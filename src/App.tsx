import React, { useState } from 'react';
import { X, Calendar, ChevronDown, FileText, Star, Gift, ArrowRight, Sparkles, AlertCircle, CheckCircle, Copy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('usage');
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);
  const [giftStep, setGiftStep] = useState('form');
  const [giftPhone, setGiftPhone] = useState('');
  const [giftAmount, setGiftAmount] = useState('');
  const [giftLink, setGiftLink] = useState('');
  const [availableAmount, setAvailableAmount] = useState(335552);
  const currentUserPhone = '18906181561';

  const [rechargeRecords, setRechargeRecords] = useState([
    { package: '100w字数包', method: '内部使用', time: '2026-01-31 20:58:50', amount: '0' },
    { package: '5w字数包', method: '试用', time: '2025-10-14 08:47:38', amount: '0' },
  ]);

  const [records, setRecords] = useState([
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '资信标生成', time: '2026-02-25 10:08:01', count: '18000' },
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '资信标生成', time: '2026-02-25 08:48:31', count: '18000' },
    { name: '向用户 13800138000 赠送字数', type: '字数赠送', time: '2026-02-24 23:12:01', count: '5000', status: '已领取' },
    { name: '向用户 13900139000 赠送字数', type: '字数赠送', time: '2026-02-24 22:15:01', count: '2000', status: '已退回' },
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '资信标生成', time: '2026-02-24 22:12:01', count: '18000' },
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '资信标生成', time: '2026-02-24 16:07:31', count: '31000' },
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '资信标生成', time: '2026-02-24 14:18:01', count: '18000' },
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '一键生成', time: '2026-02-13 15:06:35', count: '1762' },
    { name: '佳木斯国家农业高新技术产业示范区科创产...', type: '资信标生成', time: '2026-02-13 15:05:01', count: '18000' },
  ]);

  const isAmountExceeded = Number(giftAmount) > availableAmount;
  const isPhoneInvalid = giftPhone.length > 0 && giftPhone.length !== 11;
  const isSamePhone = giftPhone === currentUserPhone;

  return (
    <div className="min-h-screen bg-gray-500/50 flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-5xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-base font-medium text-gray-800">个人中心</h2>
          <button className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Cards */}
        <div className="flex border-b">
          {/* User Card */}
          <div className="flex-[1.2] p-6 flex items-center justify-between border-r">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
                <FileText className="w-6 h-6" />
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                  <div className="bg-blue-400 rounded-full p-0.5">
                    <Star className="w-3 h-3 text-white fill-white" />
                  </div>
                </div>
              </div>
              <span className="text-lg text-gray-800">{currentUserPhone}</span>
            </div>
            <button className="px-4 py-1.5 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 text-sm transition-colors">
              信息管理
            </button>
          </div>

          {/* Word Count Card */}
          <div className="flex-[1.5] p-6 flex items-center justify-between border-r">
            <div>
              <div className="text-2xl font-bold text-amber-700">{availableAmount}</div>
              <div className="text-sm text-gray-500 mt-1">剩余数字</div>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm transition-colors shadow-sm">
                充值
              </button>
              {/* Added "赠送字数" button here */}
              <button 
                onClick={() => {
                  setIsGiftModalOpen(true);
                  setGiftStep('form');
                }}
                className="px-5 py-1.5 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 text-sm transition-colors bg-white"
              >
                赠送字数
              </button>
            </div>
          </div>

          {/* Coupon Card */}
          <div className="flex-1 p-6 flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-amber-700">0</div>
              <div className="text-sm text-gray-500 mt-1">优惠券</div>
            </div>
            <button className="px-5 py-1.5 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 text-sm transition-colors">
              兑换
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-1 min-h-[500px]">
          {/* Sidebar */}
          <div className="w-40 border-r py-2 bg-white">
            <nav className="flex flex-col">
              <button onClick={() => setActiveTab('usage')} className={`px-6 py-3 text-left text-sm ${activeTab === 'usage' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>字数使用记录</button>
              <button onClick={() => setActiveTab('recharge')} className={`px-6 py-3 text-left text-sm ${activeTab === 'recharge' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>充值记录</button>
              <button onClick={() => setActiveTab('coupon')} className={`px-6 py-3 text-left text-sm ${activeTab === 'coupon' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>优惠券</button>
              <button onClick={() => setActiveTab('format')} className={`px-6 py-3 text-left text-sm ${activeTab === 'format' ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>方案格式管理</button>
            </nav>
          </div>

          {/* Table Area */}
          <div className="flex-1 p-6 flex flex-col">
            {activeTab === 'usage' && (
              <>
                {/* Table Header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-gray-800">字数使用记录</h3>
                  <div className="flex gap-3">
                    <div className="relative">
                      <select className="appearance-none border border-gray-300 rounded px-3 py-1.5 pr-8 text-sm text-gray-600 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                        <option>全部</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <div className="relative">
                      <input type="text" placeholder="请选择日期" className="border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-400 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-40" />
                      <Calendar className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="flex-1">
                  <table className="w-full text-sm text-left">
                    <thead className="text-gray-800 bg-gray-50/80 border-b border-gray-100">
                      <tr>
                        <th className="py-3 px-4 font-medium w-[40%]">项目名称</th>
                        <th className="py-3 px-4 font-medium w-[20%]">使用类型</th>
                        <th className="py-3 px-4 font-medium w-[25%]">使用时间</th>
                        <th className="py-3 px-4 font-medium w-[15%]">使用字数</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {records.map((row, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 px-4 text-gray-700">
                            <div className="flex items-center gap-2">
                              <span className="truncate max-w-[200px]" title={row.name}>{row.name}</span>
                              {row.type === '字数赠送' && row.status && (
                                <span className={`shrink-0 px-2 py-0.5 rounded text-[10px] font-medium ${
                                  row.status === '已领取' ? 'bg-green-50 text-green-600 border border-green-100' :
                                  row.status === '未领取' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                  'bg-gray-100 text-gray-500 border border-gray-200'
                                }`}>
                                  {row.status}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4 text-gray-600">{row.type}</td>
                          <td className="py-3 px-4 text-gray-600">{row.time}</td>
                          <td className="py-3 px-4 text-gray-600">{row.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-4 mt-6 text-sm text-gray-600">
                  <span>共{records.length + 15}条</span>
                  <div className="relative">
                    <select className="appearance-none border border-gray-300 rounded px-2 py-1 pr-6 focus:outline-none focus:border-blue-500">
                      <option>10条/页</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <div className="flex gap-1">
                    <button className="w-7 h-7 flex items-center justify-center border rounded text-blue-600 border-blue-600 bg-white">1</button>
                    <button className="w-7 h-7 flex items-center justify-center hover:text-blue-600">2</button>
                    <button className="w-7 h-7 flex items-center justify-center hover:text-blue-600">3</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>前往</span>
                    <input type="text" defaultValue="1" className="w-10 border border-gray-300 rounded px-1 py-1 text-center focus:outline-none focus:border-blue-500" />
                    <span>页</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'recharge' && (
              <>
                {/* Table Header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold text-gray-800">充值记录</h3>
                  <div className="flex gap-3">
                    <div className="relative">
                      <input type="text" placeholder="请选择日期" className="border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-400 bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-40" />
                      <Calendar className="w-4 h-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <button className="px-4 py-1.5 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 text-sm transition-colors bg-white">
                      去开票
                    </button>
                  </div>
                </div>

                {/* Table */}
                <div className="flex-1">
                  <table className="w-full text-sm text-center">
                    <thead className="text-gray-800 bg-gray-50/80 border-b border-gray-100">
                      <tr>
                        <th className="py-3 px-4 font-medium w-[10%]">序号</th>
                        <th className="py-3 px-4 font-medium w-[25%]">套餐</th>
                        <th className="py-3 px-4 font-medium w-[20%]">购买方式</th>
                        <th className="py-3 px-4 font-medium w-[25%]">下单时间</th>
                        <th className="py-3 px-4 font-medium w-[20%]">支付金额（元）</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {rechargeRecords.map((row, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-3 px-4 text-gray-700">{i + 1}</td>
                          <td className="py-3 px-4 text-gray-600">{row.package}</td>
                          <td className="py-3 px-4 text-gray-600">{row.method}</td>
                          <td className="py-3 px-4 text-gray-600">{row.time}</td>
                          <td className="py-3 px-4 text-gray-600">{row.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-4 mt-6 text-sm text-gray-600">
                  <span>共{rechargeRecords.length}条</span>
                  <div className="relative">
                    <select className="appearance-none border border-gray-300 rounded px-2 py-1 pr-6 focus:outline-none focus:border-blue-500">
                      <option>10条/页</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-gray-400 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <div className="flex gap-1">
                    <button className="w-7 h-7 flex items-center justify-center border rounded text-blue-600 border-blue-600 bg-white">1</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>前往</span>
                    <input type="text" defaultValue="1" className="w-10 border border-gray-300 rounded px-1 py-1 text-center focus:outline-none focus:border-blue-500" />
                    <span>页</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Gift Modal */}
      <AnimatePresence>
        {isGiftModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm"
              onClick={() => setIsGiftModalOpen(false)}
            />
            
            <AnimatePresence mode="wait">
              {giftStep === 'form' ? (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[640px] overflow-hidden flex flex-col"
                >
              {/* Header with decorative background */}
              <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-6 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-20">
                  <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute bottom-[-20px] left-[-20px] w-32 h-32 bg-blue-300 rounded-full blur-3xl"></div>
                </div>
                
                <div className="relative flex justify-between items-start z-10">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2.5 rounded-xl backdrop-blur-sm border border-white/30 shadow-inner">
                      <Gift className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        赠送字数 <Sparkles className="w-4 h-4 text-amber-300" />
                      </h3>
                      <p className="text-blue-100 text-sm mt-1">将您的可用字数分享给其他用户</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsGiftModalOpen(false)} 
                    className="text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-full transition-colors backdrop-blur-sm"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Body - Split Layout */}
              <div className="flex flex-col sm:flex-row">
                {/* Left Side: Balance Info */}
                <div className="sm:w-[240px] bg-gray-50/80 p-8 border-r border-gray-100 flex flex-col justify-center items-center text-center relative overflow-hidden">
                  {/* Subtle background pattern */}
                  <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#4f46e5 1.5px, transparent 1.5px)', backgroundSize: '16px 16px' }}></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner border border-blue-200/50">
                      <FileText className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-sm font-medium text-gray-500 mb-1">当前可用字数</p>
                    <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-700 to-indigo-800 tracking-tight">
                      {availableAmount.toLocaleString()}
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 text-xs font-medium rounded-full border border-green-200/60">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      状态正常
                    </div>
                  </div>
                </div>

                {/* Right Side: Form */}
                <div className="flex-1 p-8">
                  <div className="space-y-6">
                    {/* Phone Input */}
                    <div className="relative group">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">接收方手机号</label>
                      <div className="relative">
                        <input
                          type="text"
                          maxLength={11}
                          placeholder="请输入11位手机号码"
                          className={`w-full bg-white border-2 text-gray-900 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-4 transition-all placeholder:text-gray-400 font-medium ${
                            isPhoneInvalid || isSamePhone
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10'
                              : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/10'
                          }`}
                          value={giftPhone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '');
                            setGiftPhone(val);
                          }}
                        />
                        {giftPhone.length === 11 && !isSamePhone && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-green-500 bg-green-50 p-1 rounded-full">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                          </div>
                        )}
                      </div>
                      {/* Phone Error Message */}
                      {isPhoneInvalid && !isSamePhone && (
                        <motion.p 
                          initial={{ opacity: 0, y: -5 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          className="text-red-500 text-xs font-medium mt-2 flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> 请输入正确的11位手机号码
                        </motion.p>
                      )}
                      {isSamePhone && (
                        <motion.p 
                          initial={{ opacity: 0, y: -5 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          className="text-red-500 text-xs font-medium mt-2 flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> 赠送人与被赠送人手机号不能相同
                        </motion.p>
                      )}
                    </div>

                    {/* Amount Input */}
                    <div className="relative group">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">赠送字数</label>
                      <div className="relative">
                        <input
                          type="number"
                          placeholder="请输入需要赠送的字数"
                          className={`w-full bg-white border-2 text-gray-900 rounded-xl px-4 py-3.5 pr-16 focus:outline-none focus:ring-4 transition-all placeholder:text-gray-400 font-medium text-lg ${
                            isAmountExceeded 
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-500/10' 
                              : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-500/10'
                          }`}
                          value={giftAmount}
                          onChange={(e) => setGiftAmount(e.target.value)}
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                          <div className="h-6 w-px bg-gray-200"></div>
                          <span className="text-sm font-bold text-gray-400">字</span>
                        </div>
                      </div>
                      
                      {/* Error Message */}
                      {isAmountExceeded && (
                        <motion.p 
                          initial={{ opacity: 0, y: -5 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          className="text-red-500 text-xs font-medium mt-2 flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> 赠送字数不可超过当前可用总字数
                        </motion.p>
                      )}
                      
                      {/* Quick select chips */}
                      <div className="flex gap-2 mt-3">
                        {[1000, 5000, 10000].map(amount => (
                          <button 
                            key={amount}
                            onClick={() => setGiftAmount(amount.toString())}
                            className="px-3 py-1 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-md border border-indigo-100 hover:bg-indigo-100 transition-colors"
                          >
                            +{amount}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-8 py-5 bg-gray-50 border-t border-gray-100 flex justify-end gap-4 items-center">
                <button
                  onClick={() => setIsGiftModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    if (!giftPhone || !giftAmount) {
                      alert('请填写完整信息');
                      return;
                    }
                    if (giftPhone.length !== 11) {
                      alert('请输入正确的11位手机号码');
                      return;
                    }
                    if (isSamePhone) {
                      alert('赠送人与被赠送人手机号不能相同');
                      return;
                    }
                    if (isAmountExceeded) {
                      alert('赠送字数不可超过当前可用总字数');
                      return;
                    }
                    setGiftStep('confirm');
                  }}
                  className={`group relative px-8 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg transition-all active:scale-[0.98] overflow-hidden ${
                    isAmountExceeded || isPhoneInvalid || isSamePhone
                      ? 'bg-gray-400 cursor-not-allowed shadow-none' 
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-600/30'
                  }`}
                  disabled={isAmountExceeded || isPhoneInvalid || isSamePhone}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    确认赠送 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {/* Shine effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
                </button>
              </div>
                </motion.div>
              ) : giftStep === 'confirm' ? (
                <motion.div 
                  key="confirm"
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[400px] overflow-hidden flex flex-col p-8 text-center"
                >
                  <div className="mx-auto w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center mb-5 border border-amber-100">
                    <AlertCircle className="w-7 h-7 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">确认赠送字数？</h3>
                  <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                    您即将向 <span className="font-semibold text-gray-800">{giftPhone}</span> 赠送 <span className="font-semibold text-blue-600">{giftAmount}</span> 字数。<br/>
                    赠送后，对应字数将从您的账户扣除，该操作不可逆。
                  </p>
                  <div className="flex gap-3 w-full">
                    <button
                      onClick={() => setGiftStep('form')}
                      className="flex-1 px-4 py-3 rounded-xl text-sm font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => {
                        const now = new Date();
                        const formattedTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
                        
                        const newUsageRecord = {
                          name: `向用户 ${giftPhone} 赠送字数`,
                          type: '字数赠送',
                          time: formattedTime,
                          count: giftAmount,
                          status: '未领取'
                        };

                        setRecords([newUsageRecord, ...records]);
                        setAvailableAmount(prev => prev - Number(giftAmount));

                        // Generate a fake link
                        const code = Math.random().toString(36).substring(2, 10).toUpperCase();
                        const fakeLink = `${window.location.origin}/claim?code=${code}`;
                        setGiftLink(fakeLink);

                        setGiftStep('success');
                      }}
                      className="flex-1 px-4 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20"
                    >
                      确认
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[400px] overflow-hidden flex flex-col p-8 text-center"
                >
                  <div className="mx-auto w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mb-5 border border-green-100">
                    <CheckCircle className="w-7 h-7 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">赠送链接已生成</h3>
                  <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                    已成功扣除 <span className="font-semibold text-blue-600">{giftAmount}</span> 字数。<br/>
                    请将下方链接发送给 <span className="font-semibold text-gray-800">{giftPhone}</span>，对方点击即可领取。
                  </p>
                  
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-4 flex items-center gap-2">
                    <div className="flex-1 text-xs text-gray-600 truncate text-left select-all">
                      {giftLink}
                    </div>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(giftLink);
                        alert('链接已复制到剪贴板');
                      }}
                      className="text-blue-600 hover:text-blue-700 font-medium text-sm whitespace-nowrap px-2 flex items-center gap-1"
                    >
                      <Copy className="w-4 h-4" /> 复制
                    </button>
                  </div>

                  <div className="bg-amber-50 text-amber-600 text-xs rounded-lg p-3 mb-6 text-left flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <p>链接7天内有效，请联系接收者尽快领取，7天后若仍未领取，字数将原路返还。</p>
                  </div>

                  <button
                    onClick={() => {
                      setIsGiftModalOpen(false);
                      setGiftStep('form');
                      setGiftPhone('');
                      setGiftAmount('');
                    }}
                    className="w-full px-4 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20"
                  >
                    完成
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
