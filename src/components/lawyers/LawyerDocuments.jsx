import { useEffect, useState } from 'react'
import { FileText, Download, ExternalLink, LoaderCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'

export default function LawyerDocuments({ documents }) {
    const [documentUrls, setDocumentUrls] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let cancelled = false

        async function loadDocuments() {
            setLoading(true)
            setError('')

            try {
                const results = await Promise.all(
                    documents.map(async (doc) => {
                        const { data, error } = await supabase.storage
                            .from('lawyer-documents')
                            .createSignedUrl(doc.file_path, 60 * 60)

                        if (error) throw error

                        return [doc.id, data.signedUrl]
                    })
                )

                if (!cancelled) {
                    setDocumentUrls(Object.fromEntries(results))
                }
            } catch (err) {
                if (!cancelled) setError(err.message)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        if (documents.length) {
            loadDocuments()
        } else {
            setDocumentUrls({})
            setLoading(false)
        }

        return () => {
            cancelled = true
        }
    }, [documents])

    return (
        <section className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-4">
                <h3 className="font-semibold text-ink">
                    Uploaded Documents ({documents.length})
                </h3>
            </div>

            {loading ? (
                <div className="flex items-center gap-2 p-6 text-sm text-gray-500">
                    <LoaderCircle size={17} className="animate-spin" />
                    Loading documents...
                </div>
            ) : error ? (
                <p className="p-6 text-sm text-red-600">{error}</p>
            ) : documents.length === 0 ? (
                <p className="p-6 text-sm text-gray-500">
                    No documents uploaded.
                </p>
            ) : (
                <div className="divide-y divide-gray-100">
                    {documents.map((doc) => {
                        const url = documentUrls[doc.id]
                        const title = (doc.document_type || 'Document')
                            .replaceAll('_', ' ')

                        return (
                            <div
                                key={doc.id}
                                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="rounded-lg bg-amber-50 p-3 text-gold-dark">
                                        <FileText size={22} />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="font-medium capitalize text-ink">
                                            {title}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {new Date(doc.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                {url && (
                                    <div className="flex items-center gap-2">
                                        <a
                                            href={url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-ink hover:bg-gray-50"
                                        >
                                            <ExternalLink size={16} />
                                            Preview
                                        </a>

                                        <a
                                            href={url}
                                            download={doc.file_path.split('/').pop()}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2 text-sm text-white hover:bg-navy"
                                        >
                                            <Download size={16} />
                                            Download
                                        </a>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </section>
    )
}