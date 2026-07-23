import { Link } from 'react-router-dom'
import { Sparkles, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-dark-800 bg-dark-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary-400" />
              <span className="text-lg font-bold gradient-text">链老生活</span>
            </div>
            <p className="text-sm text-dark-400 leading-relaxed">
              一站式智慧养老服务平台，致力于为老年人提供高品质的养老生活服务。
            </p>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:text-primary-400 hover:bg-dark-700 transition-all cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </div>
              <div className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:text-primary-400 hover:bg-dark-700 transition-all cursor-pointer">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">快速链接</h3>
            <ul className="space-y-3">
              {[
                { to: '/nursing-homes', label: '找养老院' },
                { to: '/articles', label: '养老资讯' },
                { to: '/university', label: '老年大学' },
                { to: '/services', label: '生活服务' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-dark-400 hover:text-primary-400 transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">服务支持</h3>
            <ul className="space-y-3">
              {['关于我们', '联系链老', '入驻指南', '帮助中心'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-dark-400 hover:text-primary-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">联系我们</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-dark-400">
                <Phone className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <span>400-0080-429</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-dark-400">
                <Mail className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <span>contact@linkolder.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-dark-400">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-400 flex-shrink-0" />
                <span>苏州市工业园区</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-800 text-center">
          <p className="text-xs text-dark-500">© 2017-2027 链老生活 LINKOLDER.com 苏州米咖网络科技有限公司 版权所有 苏ICP备17029963号-1</p>
        </div>
      </div>
    </footer>
  )
}
