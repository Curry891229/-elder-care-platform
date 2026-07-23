import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, Copy, Check, File, X, Image } from 'lucide-react'
import { adminApi } from '../../api/admin'

export default function FileUploadPage() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [uploading, setUploading] = useState(false)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [copied, setCopied] = useState(false)
  const inputRef = useRef()

  const handleSelect = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setResult(null)
    if (f.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target.result)
      reader.readAsDataURL(f)
    } else {
      setPreview('')
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)
    try {
      const res = await adminApi.upload(file)
      if (res.success) {
        setResult(res)
        setHistory(prev => [{ url: res.url, filename: res.filename, time: new Date().toLocaleString() }, ...prev].slice(0, 20))
      }
    } catch (e) {
      alert('上传失败')
    }
    setUploading(false)
  }

  const copyUrl = async (url) => {
    try {
      await navigator.clipboard.writeText(window.location.origin + url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">文件上传</h1>
        <p className="text-sm text-dark-400 mt-1">上传图片素材到平台（支持 jpg/png/gif/webp/svg，最大 10MB）</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
          <div
            className="border-2 border-dashed border-dark-600 rounded-2xl p-10 text-center cursor-pointer hover:border-primary-500/50 transition-all"
            onClick={() => inputRef.current?.click()}
          >
            <input ref={inputRef} type="file" className="hidden" onChange={handleSelect} accept="image/*,.pdf" />
            {preview ? (
              <img src={preview} alt="preview" className="max-h-48 mx-auto rounded-xl" />
            ) : (
              <div className="py-8">
                <Image className="w-16 h-16 text-dark-500 mx-auto mb-4" />
                <p className="text-dark-400 text-sm">点击选择文件或拖拽到此处</p>
              </div>
            )}
          </div>

          {file && (
            <div className="mt-4 flex items-center justify-between p-3 rounded-xl bg-dark-800/50">
              <div className="flex items-center gap-3 min-w-0">
                <File className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm text-white truncate">{file.name}</div>
                  <div className="text-xs text-dark-500">{(file.size / 1024).toFixed(1)} KB</div>
                </div>
              </div>
              <button onClick={() => { setFile(null); setPreview(''); setResult(null) }} className="p-1 text-dark-400 hover:text-red-400">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {file && (
            <button onClick={handleUpload} disabled={uploading}
              className="w-full mt-4 py-3 bg-primary-500 hover:bg-primary-600 disabled:opacity-50 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2">
              {uploading ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploading ? '上传中...' : '上传文件'}
            </button>
          )}

          {result && (
            <div className="mt-4 p-4 rounded-xl bg-accent-500/10 border border-accent-500/30">
              <p className="text-sm text-accent-300 font-medium mb-2">上传成功</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs text-dark-300 truncate bg-dark-800 px-2 py-1 rounded">{result.url}</code>
                <button onClick={() => copyUrl(result.url)} className="p-1.5 text-dark-400 hover:text-accent-400 flex-shrink-0">
                  {copied ? <Check className="w-4 h-4 text-accent-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6">
          <h2 className="text-lg font-bold text-white mb-4">上传历史</h2>
          {history.length === 0 ? (
            <div className="text-center py-12 text-dark-500 text-sm">暂无上传记录</div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {history.map((h, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-xl bg-dark-800/50 hover:bg-dark-800 transition-all">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-white truncate">{h.filename}</div>
                    <div className="text-xs text-dark-500">{h.time}</div>
                  </div>
                  <button onClick={() => copyUrl(h.url)} className="p-1.5 text-dark-400 hover:text-primary-400 flex-shrink-0">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
