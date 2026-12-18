/* eslint-disable */
/**
 * 客户服务平台 · 纯前端预览 Mock 层
 * ------------------------------------------------------------------
 * 该前端工程原本依赖后端网关（登录 / 验证码 / 用户信息 / 动态菜单 / 各类业务接口）。
 * 为了在不启动后端的情况下直接查看界面最终呈现效果，本脚本在浏览器侧拦截
 * XMLHttpRequest 与 fetch 对 /api/** 的请求，并返回演示用 Mock 数据。
 * 仅用于界面预览，所有数据均为虚构的演示数据，不会发起真实网络请求。
 */
;(function () {
  'use strict'
  if (window.__PORTAL_PREVIEW_MOCK__) return
  window.__PORTAL_PREVIEW_MOCK__ = true

  // ============================== 验证码图片（运行时生成的演示图） ==============================
  var CAPTCHA_BG = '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'
  var CAPTCHA_BLOCK = 'iVBORw0KGgoAAAANSUhEUgAAAC8AAACbCAYAAADyfMLPAAABmElEQVR42u3a2U4VURhEYZ5LEQQnRFEURxReB5VywgFwYBQcgHfzDcrthQlgfloInpS4vmRdcHp3Un1Ld18fAAAAAAAAAAAAAAAATijb33vdPzX2WB4mcfgfPUB10/SO1esO9QD7D01tWykd+AD7Lz5sN6RVPsDuHx9sWal1jp/8ZqXWOf7+Vyu138bvGf6lHQpvzwPs/uPeZyu9cvzdTSu9cvydDSu9cvztT1Z69fj1diC8cvytdjG9cvzEmpVeOf7mqpVeOf7GipVeOX582UqvHr/UDoRXjr/+0UqvHH/tg5VeOX7svZVeOf7qOyu9kzn+yqKVXjl+dMFKrxx/ed5Krxw/8tZKrx7/ph0Irxx/6bWVXjn+4isrvXL8hTkrvXL8+ZdWeuX4c+1ievX4F+1AeOX44edWeuX4oWdWeuX4s0+t9Mrxg7LSO/B/9IOz7VBonW9GBp5YqXWOP/PYSq1z/M/6H1lpHepd7Ol2Q0pHegv+q1MzVq871u8P+PLjf/n+hk+0AAAAAAAAAAAAAAAAAAAAgL/qB4CIQFMUsOpAAAAAAElFTkSuQmCC'

  // ============================== 基础工具 ==============================
  function ok(data, message) {
    return { code: '200', message: message || 'ok', data: data === undefined ? null : data }
  }
  function clone(v) {
    return JSON.parse(JSON.stringify(v))
  }
  function pad(n) {
    return n < 10 ? '0' + n : '' + n
  }
  function fmtDate(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
  }
  function fmtDateTime(d) {
    return (
      fmtDate(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
    )
  }
  function dayOffset(n) {
    var d = new Date()
    d.setDate(d.getDate() + n)
    return d
  }
  function daysFromNow(n) {
    return fmtDate(dayOffset(n))
  }
  function timeFromNow(days, hhmm) {
    return daysFromNow(days) + ' ' + hhmm
  }
  function addDays(dateStr, n) {
    var p = String(dateStr || '').slice(0, 10).split('-')
    if (p.length !== 3) return daysFromNow(n)
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]))
    d.setDate(d.getDate() + (Number(n) || 0))
    return fmtDate(d)
  }
  function parseLocalDateTime(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?/.exec(String(s || ''))
    if (!m) return new Date()
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5]), Number(m[6] || 0))
  }
  var CARGO_CODE_MAP = {
    '服装配件': 'TEX', '纺织品': 'TEX', '医疗耗材': 'MED', '电子元器件': 'ELE',
    '化妆品': 'COS', '家具配件': 'FUR', '精密仪器': 'INS'
  }
  function cargoCodeOf(name) {
    return CARGO_CODE_MAP[name] || 'GEN'
  }
  function toInt(v, fallback) {
    var n = parseInt(v, 10)
    return isNaN(n) ? fallback : n
  }
  function pick(obj, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (obj && obj[keys[i]] !== undefined && obj[keys[i]] !== null && obj[keys[i]] !== '') {
        return obj[keys[i]]
      }
    }
    return undefined
  }
  function paginate(list, current, size) {
    current = Math.max(1, toInt(current, 1))
    size = Math.max(1, toInt(size, 10))
    var total = list.length
    var pages = Math.ceil(total / size) || 0
    var start = (current - 1) * size
    return {
      records: list.slice(start, start + size),
      total: total,
      size: size,
      current: current,
      pages: pages
    }
  }

  // ============================== 用户 / 企业信息 ==============================
  var USER_INFO = {
    roles: ['admin', 'corp_admin'],
    permissions: ['*'],
    user: {
      userId: '10086',
      username: 'zhangwei',
      nickname: '张伟',
      mobile: '13800138000',
      email: 'zhangwei@example.com',
      avatar: '',
      corpId: 'C2026001',
      userType: 1,
      otherSysAccounts: []
    },
    corp: {
      corpId: 'C2026001',
      corpType: 'VipCustomer',
      isAgent: true,
      isVipCustomer: true,
      corpName: '示例国际物流（上海）有限公司',
      corpCode: 'DEMO',
      creditCode: '91310000DEMO0000XX',
      contactName: '张伟',
      contactPhone: '13800138000'
    }
  }

  // ============================== 动态菜单（后端 getAllMenus 同构） ==============================
  function menuDir(id, name, path, icon, sort, children) {
    return {
      id: id,
      parentId: '0',
      name: name,
      extra: {
        path: path,
        menuType: 'Directory',
        component: '',
        icon: icon,
        visible: 'Y',
        keepAlive: 'Y',
        sort: sort
      },
      children: children || []
    }
  }
  function menuPage(pid, id, name, path, component, icon, sort, visible) {
    return {
      id: id,
      parentId: pid,
      name: name,
      extra: {
        path: path,
        menuType: 'Menu',
        component: component,
        icon: icon,
        visible: visible || 'Y',
        keepAlive: 'Y',
        sort: sort
      }
    }
  }
  var MENUS = [
    menuDir('100001', '订舱管理', 'res', 'ri:file-list-3-line', 1, [
      menuPage('100001', '100012', '订单查询', 'bookingList', '/res/booking/page-query', 'ri:file-list-3-line', 1),
      menuPage('100001', '100011', '订舱申请', 'bookingApply', '/res/booking/apply', 'ri:file-add-line', 2),
      menuPage('100001', '100013', 'OD 订舱', 'bookingOd', '/res/booking/od', 'ri:route-line', 3),
      menuPage('100001', '100023', '订舱产品', 'bookingProduct', '/res/booking/product', 'ri:apps-2-line', 4),
      menuPage('100001', '100014', '变更查询', 'bookingChange', '/res/booking/booking-change-query', 'ri:file-transfer-line', 5),
      menuPage('100001', '100017', '订舱详情', 'bookingDetail', '/res/booking/apply/modules/booking-detail', 'ri:file-info-line', 6, 'N'),
      menuPage('100001', '100018', '额度分配', 'quotaAllocation', '/res/booking/page-query/modules/quota-allocation', 'ri:pie-chart-2-line', 7, 'N')
    ]),
    menuDir('100002', '运单管理', 'waybill', 'ri:truck-line', 2, [
      menuPage('100002', '100034', '运单查询', 'awbSearch', '/dataService/cargo-monitor/page-query', 'ri:search-eye-line', 1)
    ]),
    menuDir('100003', '数据服务', 'dataService', 'ri:database-2-line', 3, [
      menuPage('100003', '100026', '货物跟踪', 'cargoStatusQuery', '/dataService/cargo-status/page-query', 'ri:map-pin-line', 1),
      menuPage('100003', '100037', '账单调整', 'BillAdjust', '/dataService/bill-adjust/page-query', 'ri:bill-line', 2),
      menuPage('100003', '100027', '航班查询', 'flightQuery', '/dataService/flight/page-query', 'ri:flight-takeoff-line', 3),
      menuPage('100003', '100028', '运价查询', 'rateQuery', '/dataService/rate/page-query', 'ri:price-tag-3-line', 4),
      menuPage('100003', '100029', '线上产品', 'onlineProduct', '/dataService/online-product/page-query', 'ri:shopping-bag-3-line', 5)
    ]),
    menuDir('100004', '服务投诉', 'complaints', 'ri:customer-service-2-line', 4, [
      menuPage('100004', '100015', '理赔申请', 'claimApply', '/complaints/claim/apply', 'ri:customer-service-2-line', 1),
      menuPage('100004', '100016', '理赔查询', 'claimList', '/complaints/claim/page-query', 'ri:file-search-line', 2),
      menuPage('100004', '100019', '理赔详情', 'claimDetail', '/complaints/claim/detail', 'ri:file-info-line', 3, 'N'),
      menuPage('100004', '100020', '理赔留言', 'claimMessage', '/complaints/claim/message', 'ri:message-3-line', 4, 'N')
    ])
  ]

  // ============================== 口岸清单 ==============================
  var PORTS = [
    { code: 'ALL', name: '全部口岸', count: 171 },
    { code: 'PVG', name: '上海浦东', count: 53 },
    { code: 'SHA', name: '上海虹桥', count: 21 },
    { code: 'HGH', name: '杭州萧山', count: 31 },
    { code: 'CAN', name: '广州白云', count: 24 },
    { code: 'SZX', name: '深圳宝安', count: 18 },
    { code: 'PEK', name: '北京首都', count: 14 },
    { code: 'CTU', name: '成都双流', count: 10 }
  ]

  // ============================== 舱位竞拍 ==============================
  var HALL = [
    { auctionId: 'AU2026121501', portCode: 'PVG', route: 'PVG → FRA', flightNo: 'MU219', flightDate: daysFromNow(3), uld: 'PMC', status: 'LIVE', remainSeconds: 8130, currentPrice: 12800, currency: 'CNY', minIncrement: 200, uldCount: 4, bidCount: 17 },
    { auctionId: 'AU2026121502', portCode: 'HGH', route: 'HGH → AMS', flightNo: 'MU711', flightDate: daysFromNow(4), uld: 'PAG', status: 'LIVE', remainSeconds: 6210, currentPrice: 18600, currency: 'CNY', minIncrement: 300, uldCount: 3, bidCount: 9 },
    { auctionId: 'AU2026121503', portCode: 'PVG', route: 'PVG → LHR', flightNo: 'MU551', flightDate: daysFromNow(4), uld: 'PMC', status: 'LIVE', remainSeconds: 6390, currentPrice: 21400, currency: 'CNY', minIncrement: 300, uldCount: 2, bidCount: 12 },
    { auctionId: 'AU2026121504', portCode: 'PVG', route: 'PVG → CDG', flightNo: 'MU553', flightDate: daysFromNow(5), uld: 'AKE', status: 'UPCOMING', remainSeconds: 9600, currentPrice: 9800, currency: 'CNY', minIncrement: 100, uldCount: 6, bidCount: 0 },
    { auctionId: 'AU2026121505', portCode: 'HGH', route: 'HGH → AMS', flightNo: 'MU711', flightDate: daysFromNow(4), uld: 'PMC', status: 'UPCOMING', remainSeconds: 8640, currentPrice: 16800, currency: 'CNY', minIncrement: 200, uldCount: 2, bidCount: 0 },
    { auctionId: 'AU2026121506', portCode: 'PVG', route: 'PVG → AMS', flightNo: 'MU771', flightDate: daysFromNow(5), uld: 'PAG', status: 'LIVE', remainSeconds: 4320, currentPrice: 15200, currency: 'CNY', minIncrement: 200, uldCount: 3, bidCount: 6 },
    { auctionId: 'AU2026121507', portCode: 'PVG', route: 'PVG → FRA', flightNo: 'MU219', flightDate: daysFromNow(5), uld: 'AKE', status: 'UPCOMING', remainSeconds: 10440, currentPrice: 8700, currency: 'CNY', minIncrement: 100, uldCount: 5, bidCount: 0 },
    { auctionId: 'AU2026121508', portCode: 'CAN', route: 'CAN → CDG', flightNo: 'CZ347', flightDate: daysFromNow(4), uld: 'PMC', status: 'LIVE', remainSeconds: 2820, currentPrice: 19600, currency: 'CNY', minIncrement: 300, uldCount: 4, bidCount: 11 },
    { auctionId: 'AU2026121509', portCode: 'SZX', route: 'SZX → FRA', flightNo: 'CA771', flightDate: daysFromNow(6), uld: 'PAG', status: 'LIVE', remainSeconds: 3660, currentPrice: 13900, currency: 'CNY', minIncrement: 200, uldCount: 3, bidCount: 4 },
    { auctionId: 'AU2026121510', portCode: 'PVG', route: 'PVG → LAX', flightNo: 'MU583', flightDate: daysFromNow(6), uld: 'PMC', status: 'LIVE', remainSeconds: 1890, currentPrice: 26500, currency: 'CNY', minIncrement: 500, uldCount: 5, bidCount: 23 },
    { auctionId: 'AU2026121511', portCode: 'PVG', route: 'PVG → ORD', flightNo: 'MU589', flightDate: daysFromNow(7), uld: 'AKE', status: 'UPCOMING', remainSeconds: 15300, currentPrice: 11200, currency: 'CNY', minIncrement: 100, uldCount: 8, bidCount: 0 },
    { auctionId: 'AU2026121512', portCode: 'PVG', route: 'PVG → FRA', flightNo: 'MU219', flightDate: daysFromNow(1), uld: 'PMC', status: 'ENDED', remainSeconds: null, currentPrice: 13400, currency: 'CNY', minIncrement: 200, uldCount: 3, bidCount: 21 },
    { auctionId: 'AU2026121513', portCode: 'HGH', route: 'HGH → LHR', flightNo: 'MU551', flightDate: daysFromNow(1), uld: 'PAG', status: 'ENDED', remainSeconds: null, currentPrice: 16900, currency: 'CNY', minIncrement: 200, uldCount: 2, bidCount: 14 },
    { auctionId: 'AU2026121514', portCode: 'CAN', route: 'CAN → AMS', flightNo: 'CZ307', flightDate: daysFromNow(2), uld: 'PMC', status: 'LIVE', remainSeconds: 5700, currentPrice: 14100, currency: 'CNY', minIncrement: 200, uldCount: 3, bidCount: 8 }
  ]
  // 修正部分过短/过长的倒计时（保持与页面倒计时组件兼容：LIVE/UPCOMING 用秒，ENDED 为 null）
  HALL.forEach(function (h) {
    if (h.status === 'LIVE' && h.remainSeconds != null && h.remainSeconds < 6000) h.remainSeconds += 7200
  })
  var AUCTION_LIVE = HALL.slice(0, 7).map(function (h) {
    return {
      auctionId: h.auctionId,
      route: h.route,
      flightNo: h.flightNo,
      flightDate: h.flightDate,
      uld: h.uld,
      status: h.status,
      remainSeconds: h.remainSeconds
    }
  })
  var MY_BIDS = [
    { bidId: 'BID20261215001', auctionId: 'AU2026121501', route: 'PVG → FRA', flightNo: 'MU219', flightDate: daysFromNow(3), uld: 'PMC', uldCount: 2, myBidPrice: 12800, currentPrice: 12800, currency: 'CNY', bidTime: timeFromNow(-1, '10:32'), status: 'LEADING' },
    { bidId: 'BID20261215002', auctionId: 'AU2026121502', route: 'HGH → AMS', flightNo: 'MU711', flightDate: daysFromNow(4), uld: 'PAG', uldCount: 1, myBidPrice: 18300, currentPrice: 18600, currency: 'CNY', bidTime: timeFromNow(-1, '09:48'), status: 'OUTBID' },
    { bidId: 'BID20261214003', auctionId: 'AU2026121410', route: 'PVG → LAX', flightNo: 'MU583', flightDate: daysFromNow(6), uld: 'PMC', uldCount: 3, myBidPrice: 26500, currentPrice: 26500, currency: 'CNY', bidTime: timeFromNow(-1, '16:05'), status: 'LEADING' },
    { bidId: 'BID20261212004', auctionId: 'AU2026121512', route: 'PVG → FRA', flightNo: 'MU219', flightDate: daysFromNow(1), uld: 'PMC', uldCount: 2, myBidPrice: 13400, currentPrice: 13400, currency: 'CNY', bidTime: timeFromNow(-3, '11:20'), status: 'WON' },
    { bidId: 'BID20261211005', auctionId: 'AU2026121513', route: 'HGH → LHR', flightNo: 'MU551', flightDate: daysFromNow(1), uld: 'PAG', uldCount: 1, myBidPrice: 16500, currentPrice: 16900, currency: 'CNY', bidTime: timeFromNow(-4, '14:02'), status: 'OUTBID' }
  ]
  var DEALS = [
    { dealId: 'DEAL20261212001', auctionId: 'AU2026121512', route: 'PVG → FRA', flightNo: 'MU219', flightDate: daysFromNow(1), uld: 'PMC', uldCount: 2, dealPrice: 13400, currency: 'CNY', dealTime: timeFromNow(-3, '15:00') },
    { dealId: 'DEAL20261210002', auctionId: 'AU2026121008', route: 'PVG → AMS', flightNo: 'MU771', flightDate: daysFromNow(-1), uld: 'PAG', uldCount: 3, dealPrice: 14900, currency: 'CNY', dealTime: timeFromNow(-5, '15:00') },
    { dealId: 'DEAL20261208003', auctionId: 'AU2026120805', route: 'CAN → CDG', flightNo: 'CZ347', flightDate: daysFromNow(-2), uld: 'PMC', uldCount: 4, dealPrice: 18800, currency: 'CNY', dealTime: timeFromNow(-7, '15:00') },
    { dealId: 'DEAL20261205004', auctionId: 'AU2026120502', route: 'HGH → AMS', flightNo: 'MU711', flightDate: daysFromNow(-4), uld: 'AKE', uldCount: 5, dealPrice: 8600, currency: 'CNY', dealTime: timeFromNow(-10, '15:00') }
  ]

  // ============================== 站内通知（header 铃铛 / 右栏消息） ==============================
  var NOTIFICATIONS = [
    { id: 'N2026121501', notificationId: 'N2026121501', title: '订舱 MU219 已确认舱位', notifyTime: timeFromNow(0, '09:24'), messageType: 'BOOKING_CONFIRM', content: '您提交的订舱申请（运单号 112-38492016，航班 MU219 / 2026 年冬季航季）已确认舱位，请按计划安排货物入库。', readFlag: 'N' },
    { id: 'N2026121502', notificationId: 'N2026121502', title: '舱位竞拍出价被超越提醒', notifyTime: timeFromNow(0, '08:40'), messageType: 'notice', content: '您参与的「HGH → AMS · MU711 · PAG」舱位竞拍当前最高出价为 18,600 CNY，已被其他客户超越，请及时调整出价。', readFlag: 'N' },
    { id: 'N2026121403', notificationId: 'N2026121403', title: '2026 年 12 月账单已生成', notifyTime: timeFromNow(-1, '17:10'), messageType: 'message', content: '贵司 2026 年 12 月上半月账单已生成，共计 18 笔费用，合计 268,400 CNY，可前往「账单调整」查看明细。', readFlag: 'N' },
    { id: 'N2026121304', notificationId: 'N2026121304', title: '理赔申请 CN20261213008 已受理', notifyTime: timeFromNow(-2, '11:05'), messageType: 'collection', content: '您提交的货物破损理赔申请已受理，理赔专员将在 2 个工作日内与您联系。', readFlag: 'Y' },
    { id: 'N2026121205', notificationId: 'N2026121205', title: '新航线运价上线通知', notifyTime: timeFromNow(-3, '09:00'), messageType: 'email', content: '浦东（PVG）至法兰克福（FRA）航线新增冬季加班运价产品，欢迎在线查询并订舱。', readFlag: 'Y' },
    { id: 'N2026121106', notificationId: 'N2026121106', title: '账户安全提醒：子账号登录', notifyTime: timeFromNow(-4, '20:36'), messageType: 'user', content: '您的子账号 lina 于 20:36 在新设备完成登录，如非本人操作请及时修改密码。', readFlag: 'Y' },
    { id: 'N2026121007', notificationId: 'N2026121007', title: '舱位竞拍成交通知', notifyTime: timeFromNow(-5, '15:02'), messageType: 'BOOKING_CONFIRM', content: '恭喜！您已成功竞得「PVG → FRA · MU219 · PMC ×2」舱位，成交价 13,400 CNY，请留意后续订舱确认。', readFlag: 'Y' }
  ]

  // ============================== 订舱数据（订舱管理 / 运单监控 / 货物跟踪共用） ==============================
  function buildBooking(o) {
    var firstSeg = o.segments[0]
    return {
      base: {
        resId: o.resId,
        awbPrefix: '112',
        awbNo: o.awbNo,
        origin: o.origin,
        dest: o.dest,
        pieces: o.pieces,
        weight: o.weight,
        volume: o.volume,
        chargeWeight: o.chargeWeight,
        sphcd: o.sphcd || ['GEN'],
        cargoDesc: o.cargoDesc,
        commodityCode: o.commodityCode || cargoCodeOf(o.cargoDesc),
        dimsDesc: o.dimsDesc || [],
        density: (o.density !== undefined && o.density !== null && o.density !== '') ? Number(o.density) : (o.weight && o.volume ? Math.round((Number(o.weight) / Number(o.volume)) * 10) / 10 : 0),
        remarks: o.remarks || '',
        remark: o.remarks || '',
        productCode: o.productCode || 'STD',
        productCodeName: o.productCodeName || '',
        parentResId: o.parentResId || null,
        transfer1: o.transfer1 || '',
        transfer2: o.transfer2 || '',
        transfer3: o.transfer3 || '',
        awbStatusText: firstSeg.status === 'SS' ? '已确认舱位' : '已订舱',
        charterFlag: o.charterFlag || '否',
        uldFlag: o.uldFlag || (o.uldDesc ? 'Y' : 'N'),
        uldNumber: o.uldNumber || '',
        uldOwner: o.uldOwner || '',
        uldType: o.uldType || '',
        uldDesc: o.uldDesc || '',
        loadVolume: o.loadVolume || Math.round(o.volume * 1000 * 1.15),
        loadVolumeUnit: 'dm³',
        createdAt: o.createdAt,
        flightDate: firstSeg.flightDate
      },
      segments: (o.segments || []).map(function (s, sIdx) {
        if (!s.segmentId) s.segmentId = Number(digitsOf(o.resId)) * 10 + sIdx + 1
        if (!s.salesPolicyCode && s.salesPolicyCodeName) {
          var parts = String(s.salesPolicyCodeName).split(' ')
          s.salesPolicyCode = parts.length > 1 ? parts[parts.length - 1] : ''
        }
        if (!s.std && s.flightDate && s.depTime) s.std = s.flightDate + ' ' + s.depTime
        if (!s.sta && s.flightDate && s.arrTime) s.sta = s.flightDate + ' ' + s.arrTime
        return s
      }),
      awbCalculateResultVO: (function () {
        var rate = buildRateRow({ cargoDesc: o.cargoDesc, sphcd: o.sphcd, chargeWeight: o.chargeWeight }, o.segments || [])
        rate.fee = o.fee
        rate.currency = 'CNY'
        rate.saleFee = Math.round(o.fee * 0.86)
        rate.otherFee = o.fee - rate.saleFee
        rate.totalFee = o.fee
        return rate
      })(),
      warehouse: {
        atcTime: o.atcTime,
        deliveryAddr: o.deliveryAddr,
        tdaTime: o.tdaTime,
        destAddr: o.destAddr
      }
    }
  }

  var BOOKINGS = [
    buildBooking({
      resId: 'BK20261215001',
      awbNo: '38492016',
      origin: 'PVG',
      dest: 'FRA',
      pieces: 12,
      weight: 3860,
      volume: 18.6,
      chargeWeight: 4120,
      sphcd: ['GEN'],
      cargoDesc: '服装配件',
      remarks: '客户自送浦东货站',
      productCode: 'PVG-FRA-STD',
      uldDesc: 'PMC×1',
      fee: 86420,
      createdAt: timeFromNow(-3, '10:24'),
      atcTime: timeFromNow(-1, '09:30'),
      deliveryAddr: '浦东机场西货运区 2 号货站',
      tdaTime: timeFromNow(-2, '14:10'),
      destAddr: '法兰克福机场 Cargo City North 货站',
      segments: [
        {
          depAirportCode: 'PVG', arrAirportCode: 'FRA', depAirportCity: '上海', arrAirportCity: '法兰克福',
          carrierCode: 'MU', flightNo: '219', flightDate: daysFromNow(3), depTime: '13:35', arrTime: '18:50',
          actype: 'B777F', cabinText: '主舱', durationText: '12h15m', hoursNumber: 12.25,
          salesPolicyCodeName: '标准运价 A01', status: 'SS',
          reqPieces: 12, reqWeight: 3860, reqVolume: 18.6, cfmPieces: 12, cfmWeight: 3860, cfmVolume: 18.6,
          reqUld: [{ quantity: 1, uldType: 'PMC' }], udp: 2, mdp: 1, ldp: 2, ldc: 1,
          uldRemarks: '', bookedTime: timeFromNow(-3, '11:05'), processed: true
        }
      ]
    }),
    buildBooking({
      resId: 'BK20261215002',
      awbNo: '38492020',
      origin: 'HGH',
      dest: 'FRA',
      pieces: 6,
      weight: 1240,
      volume: 7.2,
      chargeWeight: 1380,
      sphcd: ['GEN', 'PER'],
      cargoDesc: '医疗耗材',
      commodityCode: 'MED',
      remarks: '需冷链交接',
      productCode: 'HGH-FRA-STD',
      transfer1: 'AMS',
      uldDesc: 'PAG×1',
      fee: 31200,
      createdAt: timeFromNow(-2, '15:12'),
      atcTime: timeFromNow(-1, '08:45'),
      deliveryAddr: '杭州萧山机场货站 A 区',
      tdaTime: timeFromNow(-1, '16:20'),
      destAddr: '法兰克福机场 Cargo City South 货站',
      segments: [
        {
          depAirportCode: 'HGH', arrAirportCode: 'AMS', depAirportCity: '杭州', arrAirportCity: '阿姆斯特丹',
          carrierCode: 'MU', flightNo: '711', flightDate: daysFromNow(4), depTime: '11:20', arrTime: '16:40',
          actype: 'A330F', cabinText: '主舱', durationText: '12h20m', hoursNumber: 12.33,
          salesPolicyCodeName: '标准运价 B02', status: 'SS',
          reqPieces: 6, reqWeight: 1240, reqVolume: 7.2, cfmPieces: 6, cfmWeight: 1240, cfmVolume: 7.2,
          reqUld: [{ quantity: 1, uldType: 'PAG' }], udp: 1, mdp: 1, ldp: 1, ldc: 0,
          uldRemarks: '', bookedTime: timeFromNow(-2, '15:40'), processed: true
        },
        {
          depAirportCode: 'AMS', arrAirportCode: 'FRA', depAirportCity: '阿姆斯特丹', arrAirportCity: '法兰克福',
          carrierCode: 'KL', flightNo: '1763', flightDate: daysFromNow(4), depTime: '20:05', arrTime: '21:10',
          actype: 'B737-800F', cabinText: '腹舱', durationText: '1h05m', hoursNumber: 1.08,
          salesPolicyCodeName: '联程转运 C03', status: 'UU',
          reqPieces: 6, reqWeight: 1240, reqVolume: 7.2, cfmPieces: null, cfmWeight: null, cfmVolume: null,
          reqUld: [], udp: 1, mdp: 1, ldp: 0, ldc: 0,
          uldRemarks: '', bookedTime: timeFromNow(-2, '15:42'), processed: false
        }
      ]
    }),
    buildBooking({
      resId: 'BK20261215003',
      awbNo: '38492031',
      origin: 'PVG',
      dest: 'LAX',
      pieces: 24,
      weight: 6480,
      volume: 32.4,
      chargeWeight: 6800,
      sphcd: ['GEN'],
      cargoDesc: '电子元器件',
      remarks: '防静电包装',
      productCode: 'PVG-LAX-STD',
      uldDesc: 'PMC×2',
      fee: 158600,
      createdAt: timeFromNow(-1, '09:05'),
      atcTime: timeFromNow(0, '07:50'),
      deliveryAddr: '浦东机场西货运区 1 号货站',
      tdaTime: timeFromNow(-1, '15:30'),
      destAddr: '洛杉矶机场 TBIT 货运站',
      segments: [
        {
          depAirportCode: 'PVG', arrAirportCode: 'LAX', depAirportCity: '上海', arrAirportCity: '洛杉矶',
          carrierCode: 'MU', flightNo: '583', flightDate: daysFromNow(5), depTime: '21:30', arrTime: '18:20',
          actype: 'B777F', cabinText: '主舱', durationText: '11h50m', hoursNumber: 11.83,
          salesPolicyCodeName: '标准运价 A05', status: 'SS',
          reqPieces: 24, reqWeight: 6480, reqVolume: 32.4, cfmPieces: 24, cfmWeight: 6480, cfmVolume: 32.4,
          reqUld: [{ quantity: 2, uldType: 'PMC' }], udp: 3, mdp: 2, ldp: 2, ldc: 2,
          uldRemarks: '重货', bookedTime: timeFromNow(-1, '09:36'), processed: true
        }
      ]
    }),
    buildBooking({
      resId: 'BK20261215004',
      awbNo: '38492042',
      origin: 'PVG',
      dest: 'CDG',
      pieces: 8,
      weight: 2150,
      volume: 11.8,
      chargeWeight: 2360,
      sphcd: ['GEN'],
      cargoDesc: '化妆品',
      remarks: '',
      productCode: 'PVG-CDG-STD',
      uldDesc: 'AKE×1',
      fee: 42800,
      createdAt: timeFromNow(0, '08:16'),
      atcTime: timeFromNow(1, '10:00'),
      deliveryAddr: '浦东机场西货运区 2 号货站',
      tdaTime: timeFromNow(0, '13:40'),
      destAddr: '巴黎戴高乐机场 Terminal 2E 货站',
      segments: [
        {
          depAirportCode: 'PVG', arrAirportCode: 'CDG', depAirportCity: '上海', arrAirportCity: '巴黎',
          carrierCode: 'MU', flightNo: '553', flightDate: daysFromNow(4), depTime: '13:05', arrTime: '18:35',
          actype: 'B777F', cabinText: '主舱', durationText: '12h30m', hoursNumber: 12.5,
          salesPolicyCodeName: '标准运价 A02', status: 'UU',
          reqPieces: 8, reqWeight: 2150, reqVolume: 11.8, cfmPieces: null, cfmWeight: null, cfmVolume: null,
          reqUld: [{ quantity: 1, uldType: 'AKE' }], udp: 1, mdp: 1, ldp: 1, ldc: 1,
          uldRemarks: '', bookedTime: timeFromNow(0, '08:20'), processed: false
        }
      ]
    }),
    buildBooking({
      resId: 'BK20261215005',
      awbNo: '38492053',
      origin: 'CAN',
      dest: 'CDG',
      pieces: 15,
      weight: 4900,
      volume: 26.0,
      chargeWeight: 5200,
      sphcd: ['GEN'],
      cargoDesc: '家具配件',
      remarks: '超长件，需订舱确认尺寸',
      productCode: 'CAN-CDG-STD',
      uldDesc: 'PMC×2',
      fee: 112500,
      createdAt: timeFromNow(-2, '11:40'),
      atcTime: timeFromNow(0, '09:10'),
      deliveryAddr: '广州白云机场国际货站',
      tdaTime: timeFromNow(-1, '10:25'),
      destAddr: '巴黎戴高乐机场 Terminal 2E 货站',
      segments: [
        {
          depAirportCode: 'CAN', arrAirportCode: 'CDG', depAirportCity: '广州', arrAirportCity: '巴黎',
          carrierCode: 'CZ', flightNo: '347', flightDate: daysFromNow(4), depTime: '23:10', arrTime: '06:40',
          actype: 'B777F', cabinText: '主舱', durationText: '12h30m', hoursNumber: 12.5,
          salesPolicyCodeName: '标准运价 C01', status: 'SS',
          reqPieces: 15, reqWeight: 4900, reqVolume: 26.0, cfmPieces: 15, cfmWeight: 4900, cfmVolume: 26.0,
          reqUld: [{ quantity: 2, uldType: 'PMC' }], udp: 3, mdp: 2, ldp: 2, ldc: 1,
          uldRemarks: '', bookedTime: timeFromNow(-2, '12:12'), processed: true
        }
      ]
    }),
    buildBooking({
      resId: 'BK20261215006',
      awbNo: '38492064',
      origin: 'PVG',
      dest: 'ORD',
      pieces: 3,
      weight: 860,
      volume: 4.6,
      chargeWeight: 920,
      sphcd: ['GEN', 'VAL'],
      cargoDesc: '精密仪器',
      remarks: '子订舱（由 BK20261212007 拆分）',
      productCode: 'PVG-ORD-STD',
      uldDesc: 'AKE×1',
      fee: 18600,
      createdAt: timeFromNow(0, '10:02'),
      atcTime: timeFromNow(1, '14:00'),
      deliveryAddr: '浦东机场西货运区 1 号货站',
      tdaTime: timeFromNow(0, '15:30'),
      destAddr: '芝加哥奥黑尔机场 North Cargo 货站',
      parentResId: 'BK20261212007',
      segments: [
        {
          depAirportCode: 'PVG', arrAirportCode: 'ORD', depAirportCity: '上海', arrAirportCity: '芝加哥',
          carrierCode: 'MU', flightNo: '589', flightDate: daysFromNow(6), depTime: '16:20', arrTime: '15:50',
          actype: 'B777F', cabinText: '主舱', durationText: '12h30m', hoursNumber: 12.5,
          salesPolicyCodeName: '标准运价 B01', status: 'UU',
          reqPieces: 3, reqWeight: 860, reqVolume: 4.6, cfmPieces: null, cfmWeight: null, cfmVolume: null,
          reqUld: [{ quantity: 1, uldType: 'AKE' }], udp: 1, mdp: 1, ldp: 1, ldc: 0,
          uldRemarks: '精密仪器轻拿轻放', bookedTime: timeFromNow(0, '10:08'), processed: false
        }
      ]
    }),
    buildBooking({
      resId: 'BK20261215007',
      awbNo: '38492075',
      origin: 'SZX',
      dest: 'FRA',
      pieces: 10,
      weight: 3120,
      volume: 15.2,
      chargeWeight: 3320,
      sphcd: ['GEN'],
      cargoDesc: '纺织品',
      remarks: '',
      productCode: 'SZX-FRA-STD',
      uldDesc: 'PAG×1',
      fee: 69200,
      createdAt: timeFromNow(-4, '14:45'),
      atcTime: timeFromNow(-2, '10:30'),
      deliveryAddr: '深圳宝安机场国际货站',
      tdaTime: timeFromNow(-3, '09:50'),
      destAddr: '法兰克福机场 Cargo City North 货站',
      segments: [
        {
          depAirportCode: 'SZX', arrAirportCode: 'FRA', depAirportCity: '深圳', arrAirportCity: '法兰克福',
          carrierCode: 'CA', flightNo: '771', flightDate: daysFromNow(5), depTime: '00:40', arrTime: '06:55',
          actype: 'B777F', cabinText: '主舱', durationText: '12h15m', hoursNumber: 12.25,
          salesPolicyCodeName: '标准运价 C05', status: 'SS',
          reqPieces: 10, reqWeight: 3120, reqVolume: 15.2, cfmPieces: 10, cfmWeight: 3120, cfmVolume: 15.2,
          reqUld: [{ quantity: 1, uldType: 'PAG' }], udp: 2, mdp: 1, ldp: 1, ldc: 1,
          uldRemarks: '', bookedTime: timeFromNow(-4, '15:22'), processed: true
        }
      ]
    })
  ]

  function findBookingById(resId) {
    for (var i = 0; i < BOOKINGS.length; i++) {
      if (String(BOOKINGS[i].base.resId) === String(resId)) return BOOKINGS[i]
    }
    return null
  }
  function findBookingByAwb(awbPrefix, awbNo) {
    var no = String(awbNo || '').replace(/\D/g, '')
    for (var i = 0; i < BOOKINGS.length; i++) {
      var b = BOOKINGS[i].base
      if (String(b.awbNo) === no && (!awbPrefix || String(b.awbPrefix) === String(awbPrefix).replace(/\D/g, ''))) return BOOKINGS[i]
    }
    return null
  }

  function buildCargoInfo(bk) {
    var b = bk.base
    var seg = bk.segments[0]
    var tailNo = bk.segments.length > 1 ? bk.segments[bk.segments.length - 1].carrierCode + bk.segments[bk.segments.length - 1].flightNo : seg.carrierCode + seg.flightNo
    var flightNo = seg.carrierCode + seg.flightNo
    var fd = seg.flightDate
    return {
      mawbOuterDTO: {
        mawbNo: b.awbPrefix + '-' + b.awbNo,
        oriAirport: b.origin,
        arrAirport: b.dest,
        mawbPieces: b.pieces,
        weight: b.weight,
        volume: b.volume,
        cargoName: b.cargoDesc,
        flightNo: flightNo,
        flightDate: fd,
        shipper: '示例国际物流（上海）有限公司',
        consignee: 'EURO CARGO GMBH'
      },
      nodeTrailOuterInfoDTOS: [
        {
          nodeCode: 'RCS', nodeName: '收单', nodeState: '已完成', impExp: 'E', nodeTime: timeFromNow(-2, '09:20'),
          trailNodeDTOList: [
            { innerOperationDesc: '单证审核通过，货物完成收单入库', flightNo: flightNo, flightDate: fd, operator: '航空物流货站', operateStation: 'PVG', operateAirportStation: 'PVG 浦东国际机场', operateTime: timeFromNow(-2, '09:20') }
          ]
        },
        {
          nodeCode: 'DLV', nodeName: '仓储', nodeState: '已完成', impExp: 'E', nodeTime: timeFromNow(-1, '15:40'),
          trailNodeDTOList: [
            { innerOperationDesc: '货物入仓完成，仓位 A-12-03', flightNo: '', flightDate: '', operator: '航空物流货站', operateStation: 'PVG', operateAirportStation: 'PVG 浦东国际机场', operateTime: timeFromNow(-1, '15:40') }
          ]
        },
        {
          nodeCode: 'ULD', nodeName: '配载', nodeState: '已完成', impExp: 'E', nodeTime: timeFromNow(-1, '20:10'),
          trailNodeDTOList: [
            { innerOperationDesc: '完成集装器配载，ULD 号 PMC-2412-07', flightNo: flightNo, flightDate: fd, operator: '航空物流货站', operateStation: 'PVG', operateAirportStation: 'PVG 浦东国际机场', operateTime: timeFromNow(-1, '20:10') }
          ]
        },
        {
          nodeCode: 'NFD', nodeName: '核单', nodeState: '进行中', impExp: 'E', nodeTime: timeFromNow(0, '08:05'),
          trailNodeDTOList: [
            { innerOperationDesc: '运单数据已发送至海关，等待核单放行', flightNo: flightNo, flightDate: fd, operator: '航空物流货站', operateStation: 'PVG', operateAirportStation: 'PVG 浦东国际机场', operateTime: timeFromNow(0, '08:05') }
          ]
        },
        {
          nodeCode: 'DEP', nodeName: '航班', nodeState: '待处理', impExp: 'E', nodeTime: fd + ' 10:00',
          trailNodeDTOList: [
            { innerOperationDesc: '航班计划起飞，等待装载', flightNo: tailNo, flightDate: fd, operator: '航空物流货站', operateStation: 'PVG', operateAirportStation: 'PVG 浦东国际机场', operateTime: fd + ' 10:00' }
          ]
        }
      ]
    }
  }

  // ============================== 企业模块数据（我的企业） ==============================
  var CORP_USERS = [
    { userId: '2001', username: 'zhangwei', nickname: '张伟', email: 'zhangwei@example.com', mobile: '13800138000', userType: 1, roleList: [{ roleId: '3001', roleName: '企业管理员' }], status: 'Normal', passwordExpireAt: '2027-03-15 00:00:00', createTime: timeFromNow(-180, '10:00') },
    { userId: '2002', username: 'lina', nickname: '李娜', email: 'lina@example.com', mobile: '13900139000', userType: 0, roleList: [{ roleId: '3002', roleName: '订舱操作员' }], status: 'Normal', passwordExpireAt: '2027-01-20 00:00:00', createTime: timeFromNow(-120, '14:22') },
    { userId: '2003', username: 'wangqiang', nickname: '王强', email: 'wangqiang@example.com', mobile: '13700137000', userType: 0, roleList: [{ roleId: '3003', roleName: '结算专员' }], status: 'Normal', passwordExpireAt: '2026-12-30 00:00:00', createTime: timeFromNow(-95, '09:15') },
    { userId: '2004', username: 'chenjing', nickname: '陈静', email: 'chenjing@example.com', mobile: '13600136000', userType: 0, roleList: [{ roleId: '3002', roleName: '订舱操作员' }], status: 'Disabled', passwordExpireAt: '2026-11-01 00:00:00', createTime: timeFromNow(-60, '16:40') },
    { userId: '2005', username: 'liuyang', nickname: '刘洋', email: 'liuyang@example.com', mobile: '13500135000', userType: 0, roleList: [{ roleId: '3004', roleName: '客服专员' }], status: 'Normal', passwordExpireAt: '2027-05-12 00:00:00', createTime: timeFromNow(-30, '11:05') }
  ]
  var CORP_ROLES = [
    { roleId: '3001', roleName: '企业管理员', roleCode: 'CORP_ADMIN', description: '拥有企业内全部菜单与数据权限', updateBy: '张伟', updateTime: timeFromNow(-2, '16:20'), createTime: timeFromNow(-180, '10:05') },
    { roleId: '3002', roleName: '订舱操作员', roleCode: 'BOOKING_OP', description: '订舱申请、修改与货物跟踪', updateBy: '张伟', updateTime: timeFromNow(-5, '09:40'), createTime: timeFromNow(-150, '11:30') },
    { roleId: '3003', roleName: '结算专员', roleCode: 'FINANCE', description: '账单查询与调整申请', updateBy: '李娜', updateTime: timeFromNow(-9, '14:12'), createTime: timeFromNow(-130, '15:00') },
    { roleId: '3004', roleName: '客服专员', roleCode: 'SERVICE', description: '投诉与理赔处理', updateBy: '张伟', updateTime: timeFromNow(-12, '10:30'), createTime: timeFromNow(-110, '09:45') }
  ]
  var OTHER_ACCOUNTS = [
    { id: '4001', userName: 'zhangwei', otherSysUser: 'ZW001', otherSysCorp: 'EOSS', status: 'Normal', createTime: timeFromNow(-150, '10:00'), createBy: '张伟', updateTime: timeFromNow(-20, '15:20'), updateBy: '张伟' },
    { id: '4002', userName: 'lina', otherSysUser: 'LN002', otherSysCorp: 'EOSS', status: 'Normal', createTime: timeFromNow(-100, '14:10'), createBy: '张伟', updateTime: timeFromNow(-15, '09:40'), updateBy: '张伟' },
    { id: '4003', userName: 'wangqiang', otherSysUser: 'WQ003', otherSysCorp: 'ERP', status: 'Disabled', createTime: timeFromNow(-80, '11:25'), createBy: '张伟', updateTime: timeFromNow(-30, '16:05'), updateBy: '李娜' }
  ]
  var CORP_NOTICES = [
    { noticeId: 'CN2026121001', noticeType: '航线', noticeTitle: '关于 2026/27 年冬春航季部分航线调整的通知', noticeContent: '<p>尊敬的客户：</p><p>　　根据相关政策要求，需对停航的航线进行公告，具体航线信息详见附件。由此给您带来的不便，我们深表歉意，感谢您的理解与支持！</p>', popupAlert: 'Y', topAlert: 'N', effectiveDate: timeFromNow(-6, '10:00'), expireDate: daysFromNow(20) + ' 23:59:59', createBy: '张伟', readFlag: 'N' },
    { noticeId: 'CN2026120802', noticeType: '空运', noticeTitle: '关于调整国内航线货物运输燃油附加费征收标准的通知', noticeContent: '<p>尊敬的客户：</p><p>　　自 2026 年 12 月 8 日（含）起交运的货物，调整国内航线货物运输燃油附加费征收标准，具体标准以系统实际计算结果为准。</p>', popupAlert: 'Y', topAlert: 'N', effectiveDate: timeFromNow(-7, '09:30'), expireDate: daysFromNow(25) + ' 23:59:59', createBy: '张伟', readFlag: 'N' },
    { noticeId: 'CN2026120503', noticeType: '空运', noticeTitle: '关于货站部分柜台临时调整的通知', noticeContent: '<p>尊敬的客户：</p><p>　　因货站传送带维修保养，T2 航站楼货站 01-16 号柜台将于 2026 年 12 月 10 日至 12 月 20 日期间暂停办理收运业务，期间请前往 17-29 号柜台办理，具体安排以现场公告为准。</p>', popupAlert: 'N', topAlert: 'N', effectiveDate: timeFromNow(-10, '16:30'), expireDate: daysFromNow(5) + ' 23:59:59', createBy: '张伟', readFlag: 'Y' },
    { noticeId: 'CN2026120104', noticeType: '活动', noticeTitle: '浦东至法兰克福航线冬季加班运价优惠活动', noticeContent: '<p>尊敬的客户：</p><p>　　2026 年 12 月 1 日至 2027 年 1 月 31 日期间，浦东（PVG）至法兰克福（FRA）航线新增冬季加班运价产品，欢迎在线查询并订舱。</p>', popupAlert: 'N', topAlert: 'N', effectiveDate: timeFromNow(-14, '09:00'), expireDate: daysFromNow(45) + ' 23:59:59', createBy: '张伟', readFlag: 'Y' }
  ]
  var CORP_APPS = [
    { appId: 'APP202611001', appName: '订舱数据同步接口', appType: 'API', appBusiness: 'Booking', appLevel: 'L2', externalSysCode: 'EOSS', applyReason: '用于对接企业内部 ERP 的订舱数据同步', appStatus: 'Approved', appSecret: 'sk_demo_9f2c********a7e1', corpId: 'C2026001', developerId: 'DEV202501', auditBy: '平台管理员', auditTime: timeFromNow(-20, '10:20') },
    { appId: 'APP202611002', appName: '账单查询接口', appType: 'API', appBusiness: 'Billing', appLevel: 'L1', externalSysCode: 'ERP', applyReason: '用于财务系统自动拉取月度账单', appStatus: 'Pending', appSecret: '—', corpId: 'C2026001', developerId: 'DEV202502', auditBy: '', auditTime: '' },
    { appId: 'APP202610003', appName: '货物跟踪回调', appType: 'WEBHOOK', appBusiness: 'Tracking', appLevel: 'L2', externalSysCode: 'CRM', applyReason: '用于 CRM 系统订阅货物状态变更', appStatus: 'Rejected', appSecret: '—', corpId: 'C2026001', developerId: 'DEV202503', auditBy: '平台管理员', auditTime: timeFromNow(-32, '15:40') }
  ]

  // ============================== 航班 / 产品 / 对账 / 理赔 / 运价 ==============================
  var FLIGHTS = [
    { carrierCode: 'MU', flightNo: '219', flightDate: daysFromNow(3), depAirportCode: 'PVG', arrAirportCode: 'FRA', actype: 'B777F', planDepTime: '02:15', planArrTime: '08:40' },
    { carrierCode: 'MU', flightNo: '711', flightDate: daysFromNow(3), depAirportCode: 'HGH', arrAirportCode: 'AMS', actype: 'B777F', planDepTime: '23:30', planArrTime: '05:20' },
    { carrierCode: 'MU', flightNo: '551', flightDate: daysFromNow(4), depAirportCode: 'PVG', arrAirportCode: 'LHR', actype: 'A350-900', planDepTime: '11:55', planArrTime: '17:10' },
    { carrierCode: 'MU', flightNo: '553', flightDate: daysFromNow(4), depAirportCode: 'PVG', arrAirportCode: 'CDG', actype: 'B777-300ER', planDepTime: '13:05', planArrTime: '18:50' },
    { carrierCode: 'MU', flightNo: '771', flightDate: daysFromNow(5), depAirportCode: 'PVG', arrAirportCode: 'AMS', actype: 'B787-9', planDepTime: '09:40', planArrTime: '14:30' },
    { carrierCode: 'CZ', flightNo: '347', flightDate: daysFromNow(5), depAirportCode: 'CAN', arrAirportCode: 'CDG', actype: 'B777F', planDepTime: '03:10', planArrTime: '09:25' },
    { carrierCode: 'CA', flightNo: '771', flightDate: daysFromNow(5), depAirportCode: 'SZX', arrAirportCode: 'FRA', actype: 'B747-8F', planDepTime: '01:50', planArrTime: '08:05' },
    { carrierCode: 'MU', flightNo: '583', flightDate: daysFromNow(6), depAirportCode: 'PVG', arrAirportCode: 'LAX', actype: 'B777-300ER', planDepTime: '18:20', planArrTime: '14:05' },
    { carrierCode: 'MU', flightNo: '589', flightDate: daysFromNow(6), depAirportCode: 'PVG', arrAirportCode: 'ORD', actype: 'B777F', planDepTime: '07:35', planArrTime: '06:50' },
    { carrierCode: 'CZ', flightNo: '307', flightDate: daysFromNow(7), depAirportCode: 'CAN', arrAirportCode: 'AMS', actype: 'A350-900', planDepTime: '12:30', planArrTime: '17:45' },
    { carrierCode: 'KL', flightNo: '1763', flightDate: daysFromNow(7), depAirportCode: 'AMS', arrAirportCode: 'FRA', actype: 'B737-800', planDepTime: '15:20', planArrTime: '16:15' }
  ]
  var PRODUCT_CATS = [
    { productCategoryName: '标准普货', productSubClassCode: 'STD' },
    { productCategoryName: '特快时效', productSubClassCode: 'EXP' },
    { productCategoryName: '特种货物', productSubClassCode: 'SPC' },
    { productCategoryName: '包机定制', productSubClassCode: 'CHT' }
  ]
  function productCoverSvg(fileId, variant) {
    var palettes = [
      ['#0f2f73', '#1d4ed8', '#3b82f6'], ['#153a8a', '#2563eb', '#60a5fa'],
      ['#0b2a66', '#1e40af', '#4f8df5'], ['#16388a', '#2458d6', '#7dabf8'],
      ['#0e2d6e', '#1d4ed8', '#4f8df5'], ['#1a3f96', '#2563eb', '#6ea0f7'],
      ['#0c2862', '#1e4bb8', '#5b93f2'], ['#1b3f8f', '#2a63e6', '#7fa9f5']
    ]
    var num = (parseInt(String(fileId).replace(/\D/g, ''), 10) || 1)
    var p = palettes[num % palettes.length]
    var defs = '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[0] + '"/><stop offset="0.6" stop-color="' + p[1] + '"/><stop offset="1" stop-color="' + p[2] + '"/></linearGradient>'
      + '<radialGradient id="r" cx="0.78" cy="0.22" r="0.7"><stop offset="0" stop-color="#ffffff" stop-opacity="0.38"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>'
    if (variant === 'poster') {
      return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="640" viewBox="0 0 480 640">'
        + defs
        + '<rect width="480" height="640" fill="url(#g)"/><rect width="480" height="640" fill="url(#r)"/>'
        + '<circle cx="360" cy="130" r="150" fill="#ffffff" fill-opacity="0.07"/><circle cx="70" cy="530" r="130" fill="#ffffff" fill-opacity="0.06"/><circle cx="420" cy="420" r="60" fill="#ffffff" fill-opacity="0.06"/>'
        + '<path d="M28 476 C 130 380, 230 450, 448 176" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="3" stroke-dasharray="8 8"/>'
        + '<path d="M434 164 L 458 172 L 440 192 Z" fill="#ffffff" fill-opacity="0.9"/>'
        + '<text x="36" y="72" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="5" fill="#ffffff" fill-opacity="0.86">AIR CARGO</text>'
        + '<text x="36" y="484" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="42" fill="#ffffff">PREMIUM</text>'
        + '<text x="36" y="530" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="42" fill="#ffffff">AIR FREIGHT</text>'
        + '<text x="36" y="562" font-family="Arial, Helvetica, sans-serif" font-size="14" letter-spacing="3" fill="#ffffff" fill-opacity="0.82">PRODUCT SERIES</text>'
        + '<text x="448" y="618" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="128" fill="#ffffff" fill-opacity="0.22">0' + num + '</text>'
        + '</svg>'
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="240" viewBox="0 0 640 240">'
      + defs
      + '<rect width="640" height="240" fill="url(#g)"/><rect width="640" height="240" fill="url(#r)"/>'
      + '<circle cx="520" cy="60" r="110" fill="#ffffff" fill-opacity="0.07"/><circle cx="590" cy="190" r="70" fill="#ffffff" fill-opacity="0.08"/>'
      + '<path d="M40 178 C 170 70, 330 220, 600 78" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2.5" stroke-dasharray="7 7"/>'
      + '<path d="M586 70 L 606 74 L 594 90 Z" fill="#ffffff" fill-opacity="0.85"/>'
      + '<text x="44" y="66" font-family="Arial, Helvetica, sans-serif" font-size="15" letter-spacing="4" fill="#ffffff" fill-opacity="0.82">AIR CARGO</text>'
      + '<text x="44" y="104" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="27" fill="#ffffff">PREMIUM AIR FREIGHT</text>'
      + '<text x="44" y="134" font-family="Arial, Helvetica, sans-serif" font-size="14" letter-spacing="2" fill="#ffffff" fill-opacity="0.8">PRODUCT SERIES · 0' + num + '</text>'
      + '<text x="596" y="214" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="46" fill="#ffffff" fill-opacity="0.24">0' + num + '</text>'
      + '</svg>'
  }
  var PRODUCTS = [
    { productCode: 'PVG-FRA-STD', productName: '浦东—法兰克福标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于普货、一般贸易货物，单件重量不超过 3000kg', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-1', fileName: 'cover-1.svg' }, routeList: [{ flightVoyage: 'PVG-FRA', flightVoyageNameCn: '浦东-法兰克福' }, { flightVoyage: 'PVG-AMS-FRA', flightVoyageNameCn: '浦东-阿姆斯特丹-法兰克福' }] },
    { productCode: 'PVG-LAX-STD', productName: '浦东—洛杉矶标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于美线普货，支持托盘及散货交运', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-2', fileName: 'cover-2.svg' }, routeList: [{ flightVoyage: 'PVG-LAX', flightVoyageNameCn: '浦东-洛杉矶' }] },
    { productCode: 'CAN-CDG-STD', productName: '广州—巴黎标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于华南地区出口欧洲普货', productVersion: 'V2026.11', productLogoAttachment: { ecmFileId: 'cover-3', fileName: 'cover-3.svg' }, routeList: [{ flightVoyage: 'CAN-CDG', flightVoyageNameCn: '广州-巴黎' }] },
    { productCode: 'PVG-LHR-EXP', productName: '浦东—伦敦特快时效产品', productSubClassCode: 'EXP', applyCondition: '承诺 24 小时内起飞，优先装载', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-4', fileName: 'cover-4.svg' }, routeList: [{ flightVoyage: 'PVG-LHR', flightVoyageNameCn: '浦东-伦敦' }] },
    { productCode: 'HGH-AMS-EXP', productName: '杭州—阿姆斯特丹特快时效产品', productSubClassCode: 'EXP', applyCondition: '适用于高时效要求跨境电商货物', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-5', fileName: 'cover-5.svg' }, routeList: [{ flightVoyage: 'HGH-AMS', flightVoyageNameCn: '杭州-阿姆斯特丹' }] },
    { productCode: 'PVG-ORD-SPC', productName: '浦东—芝加哥特种货物产品', productSubClassCode: 'SPC', applyCondition: '适用于冷链、活体动物、危险品等特种货物', productVersion: 'V2026.10', productLogoAttachment: { ecmFileId: 'cover-6', fileName: 'cover-6.svg' }, routeList: [{ flightVoyage: 'PVG-ORD', flightVoyageNameCn: '浦东-芝加哥' }] },
    { productCode: 'SZX-FRA-SPC', productName: '深圳—法兰克福特种货物产品', productSubClassCode: 'SPC', applyCondition: '适用于温控医药及高价值特种货物', productVersion: 'V2026.11', productLogoAttachment: { ecmFileId: 'cover-7', fileName: 'cover-7.svg' }, routeList: [{ flightVoyage: 'SZX-FRA', flightVoyageNameCn: '深圳-法兰克福' }] },
    { productCode: 'PVG-EU-CHT', productName: '浦东—欧洲包机定制产品', productSubClassCode: 'CHT', applyCondition: '按客户需求定制航线、时刻与舱位', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-8', fileName: 'cover-8.svg' }, routeList: [{ flightVoyage: 'PVG-FRA', flightVoyageNameCn: '浦东-法兰克福' }, { flightVoyage: 'PVG-AMS', flightVoyageNameCn: '浦东-阿姆斯特丹' }, { flightVoyage: 'PVG-CDG', flightVoyageNameCn: '浦东-巴黎' }, { flightVoyage: 'PVG-LHR', flightVoyageNameCn: '浦东-伦敦' }] },
    { productCode: 'PVG-CDG-STD', productName: '浦东—巴黎标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于欧洲线普货，支持散货及整板交运', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-9', fileName: 'cover-9.svg' }, routeList: [{ flightVoyage: 'PVG-CDG', flightVoyageNameCn: '浦东-巴黎' }, { flightVoyage: 'PVG-AMS-CDG', flightVoyageNameCn: '浦东-阿姆斯特丹-巴黎' }] },
    { productCode: 'PVG-AMS-STD', productName: '浦东—阿姆斯特丹标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于欧洲线普货及转关货物', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-10', fileName: 'cover-10.svg' }, routeList: [{ flightVoyage: 'PVG-AMS', flightVoyageNameCn: '浦东-阿姆斯特丹' }] },
    { productCode: 'HGH-FRA-STD', productName: '杭州—法兰克福标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于浙沪地区出口欧洲普货，经阿姆斯特丹中转', productVersion: 'V2026.11', productLogoAttachment: { ecmFileId: 'cover-11', fileName: 'cover-11.svg' }, routeList: [{ flightVoyage: 'HGH-AMS-FRA', flightVoyageNameCn: '杭州-阿姆斯特丹-法兰克福' }] },
    { productCode: 'PVG-ORD-STD', productName: '浦东—芝加哥标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于美线普货，支持整板交运', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-12', fileName: 'cover-12.svg' }, routeList: [{ flightVoyage: 'PVG-ORD', flightVoyageNameCn: '浦东-芝加哥' }] },
    { productCode: 'SZX-FRA-STD', productName: '深圳—法兰克福标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于华南地区出口欧洲普货', productVersion: 'V2026.11', productLogoAttachment: { ecmFileId: 'cover-13', fileName: 'cover-13.svg' }, routeList: [{ flightVoyage: 'SZX-FRA', flightVoyageNameCn: '深圳-法兰克福' }] },
    { productCode: 'CAN-AMS-STD', productName: '广州—阿姆斯特丹标准普货产品', productSubClassCode: 'STD', applyCondition: '适用于华南地区出口欧洲普货，支持散货及整板交运', productVersion: 'V2026.12', productLogoAttachment: { ecmFileId: 'cover-14', fileName: 'cover-14.svg' }, routeList: [{ flightVoyage: 'CAN-AMS', flightVoyageNameCn: '广州-阿姆斯特丹' }] }
  ]
  var LEG_FLIGHT_MAP = {
    'PVG-FRA': ['MU219', 'MU221'], 'PVG-AMS': ['MU771', 'MU791'], 'AMS-FRA': ['KL1763', 'KL1767'],
    'AMS-CDG': ['KL1243', 'KL1245'], 'PVG-LHR': ['MU551'], 'PVG-CDG': ['MU553', 'MU561'],
    'PVG-LAX': ['MU583'], 'PVG-ORD': ['MU589'], 'HGH-AMS': ['MU711'], 'CAN-CDG': ['CZ347'],
    'CAN-AMS': ['CZ307'], 'SZX-FRA': ['CA771']
  }
  function buildVoyageMap(p) {
    var map = {}
    ;(p.routeList || []).forEach(function (r) {
      var pts = String(r.flightVoyage || '').split('-')
      for (var i = 0; i < pts.length - 1; i++) {
        var leg = pts[i] + '-' + pts[i + 1]
        if (!map[leg] && LEG_FLIGHT_MAP[leg]) map[leg] = LEG_FLIGHT_MAP[leg].slice()
      }
    })
    return map
  }
  function voyageMatches(voyage, origin, dest, t1, t2, t3) {
    if (!origin && !dest) return true
    var pts = String(voyage || '').split('-')
    var want = [origin, t1, t2, t3, dest].filter(function (x) { return !!x })
    if (!origin) want.unshift(pts[0])
    if (!dest) want.push(pts[pts.length - 1])
    if (want.length !== pts.length) return false
    for (var i = 0; i < pts.length; i++) {
      if (String(pts[i]).toUpperCase() !== String(want[i]).toUpperCase()) return false
    }
    return true
  }
  function productListForQuery(q) {
    q = q || {}
    var origin = q.origin ? String(q.origin).toUpperCase() : ''
    var dest = q.dest ? String(q.dest).toUpperCase() : ''
    var t1 = q.transfer1 ? String(q.transfer1).toUpperCase() : ''
    var t2 = q.transfer2 ? String(q.transfer2).toUpperCase() : ''
    var t3 = q.transfer3 ? String(q.transfer3).toUpperCase() : ''
    var seen = {}
    var hit = []
    function push(p) {
      if (seen[p.productCode]) return
      seen[p.productCode] = true
      hit.push(p)
    }
    if (!origin && !dest) {
      PRODUCTS.forEach(push)
    } else {
      PRODUCTS.forEach(function (p) {
        if ((p.routeList || []).some(function (r) { return voyageMatches(r.flightVoyage, origin, dest, t1, t2, t3) })) push(p)
      })
      // 宽松匹配：同起讫点但经停不同的产品也一并返回，避免用户先选产品后选经停时校验失败
      PRODUCTS.forEach(function (p) {
        if ((p.routeList || []).some(function (r) { return voyageMatches(r.flightVoyage, origin, dest, '', '', '') })) push(p)
      })
    }
    return hit.map(function (p) {
      return {
        productCode: p.productCode,
        productName: p.productName,
        productSubClassCode: p.productSubClassCode,
        applyCondition: p.applyCondition,
        productVersion: p.productVersion,
        productLogoAttachment: p.productLogoAttachment,
        routeList: p.routeList,
        salesPolicyMultiple: false,
        voyageFlightNoMap: buildVoyageMap(p)
      }
    })
  }
  var BILL_ROWS = [
    { awbNo: '38492016', awbPrefix: '112', totalCollected: 86420, price: 21.0, settledWeight: 4120, oriAirport: 'PVG', desAirport: 'FRA', blnFlightNo: 'MU219', blnFlightDate: daysFromNow(-1), cargoCode: 'GEN', bookingAgreementTypeDictName: '标准协议', salesPolicyCodeDictName: 'A01 标准公布运价', approveStatus: '3', applyAdjustFlag: 'N' },
    { awbNo: '38492020', awbPrefix: '112', totalCollected: 31200, price: 22.6, settledWeight: 1380, oriAirport: 'PVG', desAirport: 'AMS', blnFlightNo: 'MU711', blnFlightDate: daysFromNow(-2), cargoCode: 'GEN', bookingAgreementTypeDictName: '特惠协议', salesPolicyCodeDictName: 'A02 标准公布运价', approveStatus: '2', applyAdjustFlag: 'N' },
    { awbNo: '38492031', awbPrefix: '112', totalCollected: 158600, price: 23.3, settledWeight: 6800, oriAirport: 'PVG', desAirport: 'LAX', blnFlightNo: 'MU583', blnFlightDate: daysFromNow(-3), cargoCode: 'PER', bookingAgreementTypeDictName: '标准协议', salesPolicyCodeDictName: 'B01 特惠公布运价', approveStatus: '3', applyAdjustFlag: 'Y' },
    { awbNo: '38492042', awbPrefix: '112', totalCollected: 42800, price: 18.1, settledWeight: 2360, oriAirport: 'PVG', desAirport: 'CDG', blnFlightNo: 'MU553', blnFlightDate: daysFromNow(-4), cargoCode: 'GEN', bookingAgreementTypeDictName: '标准协议', salesPolicyCodeDictName: 'A01 标准公布运价', approveStatus: '1', applyAdjustFlag: 'N' },
    { awbNo: '38492053', awbPrefix: '112', totalCollected: 112500, price: 21.6, settledWeight: 5200, oriAirport: 'CAN', desAirport: 'CDG', blnFlightNo: 'CZ347', blnFlightDate: daysFromNow(-5), cargoCode: 'GEN', bookingAgreementTypeDictName: '特惠协议', salesPolicyCodeDictName: 'A02 标准公布运价', approveStatus: '4', applyAdjustFlag: 'N' },
    { awbNo: '38492075', awbPrefix: '112', totalCollected: 69200, price: 20.8, settledWeight: 3320, oriAirport: 'SZX', desAirport: 'FRA', blnFlightNo: 'CA771', blnFlightDate: daysFromNow(-2), cargoCode: 'SPC', bookingAgreementTypeDictName: '标准协议', salesPolicyCodeDictName: 'B01 特惠公布运价', approveStatus: '2', applyAdjustFlag: 'Y' }
  ]
  var CLAIM_ROWS = [
    { claimId: 'CL20261215001', claimNo: 'CL20261215001', awbPrefix: '112', awbNo: '38492016', claimType: '2', claimStatus: '3', submitTime: daysFromNow(-1) + ' 10:24:18', flightNoFirst: 'MU219', flightDateFirst: daysFromNow(-1), origin: 'PVG', destination: 'FRA', updateTime: timeFromNow(-1, '16:05') },
    { claimId: 'CL20261215002', claimNo: 'CL20261215002', awbPrefix: '112', awbNo: '38492020', claimType: '1', claimStatus: '2', submitTime: daysFromNow(-2) + ' 14:12:40', flightNoFirst: 'MU711', flightDateFirst: daysFromNow(-2), origin: 'PVG', destination: 'AMS', updateTime: timeFromNow(-2, '09:30') },
    { claimId: 'CL20261215003', claimNo: 'CL20261215003', awbPrefix: '112', awbNo: '38492031', claimType: '2', claimStatus: '5', submitTime: daysFromNow(-4) + ' 09:03:55', flightNoFirst: 'MU583', flightDateFirst: daysFromNow(-3), origin: 'PVG', destination: 'LAX', updateTime: timeFromNow(-1, '11:20') },
    { claimId: 'CL20261215004', claimNo: 'CL20261215004', awbPrefix: '112', awbNo: '38492042', claimType: '2', claimStatus: '9', submitTime: daysFromNow(-6) + ' 16:48:02', flightNoFirst: 'MU553', flightDateFirst: daysFromNow(-4), origin: 'PVG', destination: 'CDG', updateTime: timeFromNow(-3, '15:10') },
    { claimId: 'CL20261215005', claimNo: 'CL20261215005', awbPrefix: '112', awbNo: '38492053', claimType: '1', claimStatus: '3', submitTime: daysFromNow(-3) + ' 08:31:27', flightNoFirst: 'CZ347', flightDateFirst: daysFromNow(-5), origin: 'CAN', destination: 'CDG', updateTime: timeFromNow(-1, '10:42') }
  ]
  // 理赔详情 / 理赔留言 扩展数据（按 claimId 索引）
  var CLAIM_EXTRAS = {
    CL20261215001: {
      department: '上海理赔中心', caseNo: 'CASE20261215001', pieces: 12, weight: 3860, commodity: '服装配件',
      claimerType: '3', claimer: '张伟', contact: 'zhangwei@example.com', pickDate: daysFromNow(-2),
      claimAmount: 48600, currency: 'CNY',
      carrierCode1: 'MU', flightNo1: '219',
      reasons: [
        { reasonId: '1', reason: '1', claimPieces: 3, claimWeight: 420, remark: '外箱受压变形，内件破损' },
        { reasonId: '2', reason: '2', claimPieces: 2, claimWeight: 260, remark: '纸箱受潮，内件锈蚀' }
      ],
      attachments: [
        { id: 1, type: '1', fileName: '预索赔函-11238492016.pdf', ecmFileId: 9001, status: '1', reason: '' },
        { id: 2, type: '2', fileName: '主运单-11238492016.pdf', ecmFileId: 9002, status: '1', reason: '' },
        { id: 3, type: '3', fileName: '破损报告-11238492016.pdf', ecmFileId: 9003, status: '1', reason: '' },
        { id: 4, type: '7', fileName: '正式索赔函-11238492016.pdf', ecmFileId: 9004, status: '1', reason: '' },
        { id: 5, type: '12', fileName: '商业发票-11238492016.xlsx', ecmFileId: 9005, status: '1', reason: '' }
      ],
      remarkList: [
        { operateId: 'RM001', claimId: 'CL20261215001', operateContent: '已收到客户补充的破损照片，正在审核。', createBy: '理赔专员 李娜', createTime: timeFromNow(-1, '14:20') },
        { operateId: 'RM002', claimId: 'CL20261215001', operateContent: '客户来电确认索赔金额为 48600 CNY。', createBy: '理赔专员 李娜', createTime: timeFromNow(-1, '10:05') }
      ],
      operationList: [
        { createTime: timeFromNow(-1, '16:05'), createBy: '张伟', operateType: '提交', operateContent: '提交正式索赔申请' },
        { createTime: timeFromNow(-1, '09:40'), createBy: '李娜', operateType: '受理', operateContent: '案件受理，进入处理流程' }
      ],
      auditList: [
        { auditId: 'AD001', auditTime: timeFromNow(-1, '09:15'), auditor: '王强', auditType: '正式索赔审核', auditResult: '通过', auditComment: '材料齐全，同意受理' }
      ],
      processRecordVO: {
        preSubmitTime: timeFromNow(-3, '10:12'), preSubmitUser: '张伟', preAuditTime: timeFromNow(-2, '09:30'), preAuditUser: '李娜', preResult: 1,
        saveTime: timeFromNow(-1, '09:40'), userSave: '张伟',
        submitTimeForm: timeFromNow(-1, '10:24'), userSubmit: '张伟',
        processDateForm: timeFromNow(-1, '13:30'), userReply: '李娜'
      }
    },
    CL20261215002: {
      department: '上海理赔中心', caseNo: 'CASE20261215002', pieces: 8, weight: 1260, commodity: '电子元器件',
      claimerType: '3', claimer: '陈静', contact: 'chenjing@example.com', pickDate: daysFromNow(-3),
      claimAmount: 0, currency: 'CNY',
      carrierCode1: 'MU', flightNo1: '711',
      reasons: [{ reasonId: '3', reason: '3', claimPieces: 1, claimWeight: 18, remark: '开箱后发现少 1 件' }],
      attachments: [
        { id: 11, type: '1', fileName: '预索赔函-11238492020.pdf', ecmFileId: 9011, status: '1', reason: '' },
        { id: 12, type: '2', fileName: '主运单-11238492020.pdf', ecmFileId: 9012, status: '1', reason: '' },
        { id: 13, type: '4', fileName: '少货报告-11238492020.pdf', ecmFileId: 9013, status: '0', reason: '' }
      ],
      remarkList: [
        { operateId: 'RM011', claimId: 'CL20261215002', operateContent: '预索赔资料已提交，等待审核。', createBy: '陈静', createTime: timeFromNow(-2, '14:15') }
      ],
      operationList: [
        { createTime: timeFromNow(-2, '14:12'), createBy: '陈静', operateType: '提交', operateContent: '提交预索赔申请' }
      ],
      auditList: [],
      processRecordVO: {
        preSubmitTime: timeFromNow(-2, '14:12'), preSubmitUser: '陈静',
        preAuditTime: timeFromNow(-1, '16:00'), preAuditUser: '李娜', preResult: 1
      }
    },
    CL20261215003: {
      department: '上海理赔中心', caseNo: 'CASE20261215003', pieces: 24, weight: 5320, commodity: '机械零配件',
      claimerType: '1', claimer: '刘洋', contact: 'liuyang@example.com', pickDate: daysFromNow(-5),
      claimAmount: 76500, currency: 'CNY',
      carrierCode1: 'MU', flightNo1: '583',
      reasons: [{ reasonId: '2', reason: '2', claimPieces: 6, claimWeight: 980, remark: '整托货物受潮生锈' }],
      attachments: [
        { id: 21, type: '1', fileName: '预索赔函-11238492031.pdf', ecmFileId: 9021, status: '1', reason: '' },
        { id: 22, type: '2', fileName: '主运单-11238492031.pdf', ecmFileId: 9022, status: '1', reason: '' },
        { id: 23, type: '3', fileName: '破损报告-11238492031.pdf', ecmFileId: 9023, status: '1', reason: '' },
        { id: 24, type: '7', fileName: '正式索赔函-11238492031.pdf', ecmFileId: 9024, status: '1', reason: '' },
        { id: 25, type: '10', fileName: '商检报告-11238492031.pdf', ecmFileId: 9025, status: '1', reason: '' },
        { id: 26, type: '12', fileName: '商业发票-11238492031.xlsx', ecmFileId: 9026, status: '1', reason: '' }
      ],
      remarkList: [
        { operateId: 'RM021', claimId: 'CL20261215003', operateContent: '已向客户提供赔付方案，等待客户确认。', createBy: '理赔专员 李娜', createTime: timeFromNow(-1, '11:20') }
      ],
      operationList: [
        { createTime: timeFromNow(-1, '11:20'), createBy: '李娜', operateType: '提供赔付方案', operateContent: '提供赔付方案，赔付金额 76500 CNY' },
        { createTime: timeFromNow(-3, '09:30'), createBy: '李娜', operateType: '受理', operateContent: '案件受理，进入处理流程' }
      ],
      auditList: [
        { auditId: 'AD021', auditTime: timeFromNow(-2, '15:10'), auditor: '王强', auditType: '正式索赔审核', auditResult: '通过', auditComment: '同意受理并按方案赔付' }
      ],
      paymentPlan: {
        claimId: 'CL20261215003', customerLossAmount: 76500, customerLossCurrency: 'CNY', customerLossAmountCny: 76500,
        liabilityLimit: 76500, liabilityLimitCurrency: 'CNY', liabilityLimitCny: 76500,
        compensationAmount: 76500, compensationCurrency: 'CNY', compensationAmountCny: 76500,
        insurancePayout: 0, insurancePayoutCurrency: 'CNY', insurancePayoutCny: 0,
        settlementTime: daysFromNow(-1), remark: '按实际损失金额全额赔付'
      },
      processRecordVO: {
        preSubmitTime: timeFromNow(-5, '09:00'), preSubmitUser: '刘洋', preAuditTime: timeFromNow(-4, '10:30'), preAuditUser: '李娜', preResult: 1,
        saveTime: timeFromNow(-4, '09:03'), userSave: '刘洋',
        submitTimeForm: timeFromNow(-4, '09:03'), userSubmit: '刘洋',
        processDateForm: timeFromNow(-3, '09:30'), userReply: '李娜',
        replyDate: timeFromNow(-2, '14:00'),
        providePlanDate: timeFromNow(-1, '11:20'), userSupport: '赵敏'
      }
    },
    CL20261215004: {
      department: '上海理赔中心', caseNo: 'CASE20261215004', pieces: 16, weight: 2360, commodity: '家居用品',
      claimerType: '2', claimer: '周敏', contact: 'zhoumin@example.com', pickDate: daysFromNow(-6),
      claimAmount: 32800, currency: 'USD',
      carrierCode1: 'MU', flightNo1: '553',
      reasons: [{ reasonId: '1', reason: '1', claimPieces: 4, claimWeight: 310, remark: '外包装破损，部分家具开裂' }],
      attachments: [
        { id: 31, type: '1', fileName: '预索赔函-11238492042.pdf', ecmFileId: 9031, status: '1', reason: '' },
        { id: 32, type: '2', fileName: '主运单-11238492042.pdf', ecmFileId: 9032, status: '1', reason: '' },
        { id: 33, type: '3', fileName: '破损报告-11238492042.pdf', ecmFileId: 9033, status: '1', reason: '' },
        { id: 34, type: '7', fileName: '正式索赔函-11238492042.pdf', ecmFileId: 9034, status: '1', reason: '' },
        { id: 35, type: '8', fileName: '权益转让书-11238492042.pdf', ecmFileId: 9035, status: '1', reason: '' },
        { id: 36, type: '18', fileName: '责任解除书-11238492042.pdf', ecmFileId: 9036, status: '1', reason: '' }
      ],
      remarkList: [
        { operateId: 'RM031', claimId: 'CL20261215004', operateContent: '客户已签署责任解除书，赔付款项已支付完成，案件结案。', createBy: '理赔专员 李娜', createTime: timeFromNow(-3, '15:10') }
      ],
      operationList: [
        { createTime: timeFromNow(-3, '15:10'), createBy: '财务 孙皓', operateType: '支付赔款', operateContent: '已支付赔款 32800 USD' },
        { createTime: timeFromNow(-4, '10:00'), createBy: '李娜', operateType: '达成和解', operateContent: '双方达成和解并签署责任解除书' }
      ],
      auditList: [
        { auditId: 'AD031', auditTime: timeFromNow(-5, '11:00'), auditor: '王强', auditType: '赔付审批', auditResult: '通过', auditComment: '同意赔付 32800 USD' }
      ],
      paymentPlan: {
        claimId: 'CL20261215004', customerLossAmount: 32800, customerLossCurrency: 'USD', customerLossAmountCny: 236160,
        liabilityLimit: 32800, liabilityLimitCurrency: 'USD', liabilityLimitCny: 236160,
        compensationAmount: 32800, compensationCurrency: 'USD', compensationAmountCny: 236160,
        insurancePayout: 0, insurancePayoutCurrency: 'USD', insurancePayoutCny: 0,
        settlementTime: daysFromNow(-4), remark: '双方协商一致，一次性赔付'
      },
      processRecordVO: {
        preSubmitTime: timeFromNow(-8, '09:00'), preSubmitUser: '周敏', preAuditTime: timeFromNow(-7, '10:00'), preAuditUser: '李娜', preResult: 1,
        saveTime: timeFromNow(-6, '16:48'), userSave: '周敏',
        submitTimeForm: timeFromNow(-6, '16:48'), userSubmit: '周敏',
        processDateForm: timeFromNow(-5, '09:20'), userReply: '李娜',
        replyDate: timeFromNow(-5, '10:30'),
        providePlanDate: timeFromNow(-5, '14:00'), userSupport: '赵敏',
        reconciliationDate: timeFromNow(-4, '10:00'), userPlan: '赵敏',
        sfrDate: timeFromNow(-4, '16:00'), userSupportReview: '王强',
        approvalDate: timeFromNow(-3, '09:30'), userAudit: '王强',
        payDate: timeFromNow(-3, '15:10'), userPay: '孙皓',
        endDate: timeFromNow(-3, '15:30'), userComplete: '李娜'
      }
    },
    CL20261215005: {
      department: '广州理赔中心', caseNo: 'CASE20261215005', pieces: 20, weight: 5200, commodity: '纺织品',
      claimerType: '3', claimer: '黄磊', contact: 'huanglei@example.com', pickDate: daysFromNow(-4),
      claimAmount: 0, currency: 'CNY',
      carrierCode1: 'CZ', flightNo1: '347',
      reasons: [{ reasonId: '4', reason: '4', claimPieces: 20, claimWeight: 5200, remark: '航班延误导致提货延迟' }],
      attachments: [
        { id: 41, type: '1', fileName: '预索赔函-11238492053.pdf', ecmFileId: 9041, status: '1', reason: '' },
        { id: 42, type: '2', fileName: '主运单-11238492053.pdf', ecmFileId: 9042, status: '1', reason: '' },
        { id: 43, type: '5', fileName: '提货证明-11238492053.pdf', ecmFileId: 9043, status: '1', reason: '' }
      ],
      remarkList: [],
      operationList: [
        { createTime: timeFromNow(-3, '08:31'), createBy: '黄磊', operateType: '提交', operateContent: '提交预索赔申请' }
      ],
      auditList: [],
      processRecordVO: {
        preSubmitTime: timeFromNow(-3, '08:31'), preSubmitUser: '黄磊',
        preAuditTime: timeFromNow(-1, '10:42'), preAuditUser: '吴倩', preResult: 1
      }
    }
  }
  var CLAIM_REPLY_STATUS = { CL20261215001: '0', CL20261215002: '1', CL20261215003: '1', CL20261215004: '1', CL20261215005: '0' }
  var CLAIM_MESSAGES = {
    CL20261215002: [
      { id: 1, content: '您好，少货报告已上传，请帮忙确认是否需要补充其他材料？', senderName: '陈静', createTime: timeFromNow(-2, '14:20'), unread: false },
      { id: 2, content: '您好，少货报告已收到，正在审核中，请耐心等待。', senderName: '理赔专员 李娜', createTime: timeFromNow(-1, '16:05'), unread: false }
    ],
    CL20261215003: [
      { id: 3, content: '请问赔付方案大概什么时候可以确认？', senderName: '刘洋', createTime: timeFromNow(-2, '11:00'), unread: false },
      { id: 4, content: '您好，赔付方案已提交，赔付金额 76500 CNY，请查收确认。', senderName: '理赔专员 李娜', createTime: timeFromNow(-1, '11:25'), unread: false }
    ],
    CL20261215004: [
      { id: 5, content: '赔付款项已到账，感谢处理！', senderName: '周敏', createTime: timeFromNow(-3, '16:02'), unread: false }
    ]
  }
  var LAST_CLAIM_ID = null
  var CLAIM_MSG_SEQ = 100
  function findClaimRow(claimId) {
    var key = String(claimId || '')
    for (var i = 0; i < CLAIM_ROWS.length; i++) {
      if (CLAIM_ROWS[i].claimId === key || CLAIM_ROWS[i].claimNo === key) return CLAIM_ROWS[i]
    }
    return null
  }
  function buildClaimDetail(claimId) {
    var row = findClaimRow(claimId) || CLAIM_ROWS[0]
    var ex = clone(CLAIM_EXTRAS[row.claimId] || {})
    var detail = {
      claimId: row.claimId, claimNo: row.claimNo, awbPrefix: row.awbPrefix, awbNo: row.awbNo,
      claimType: row.claimType, claimStatus: row.claimStatus, submitTime: row.submitTime,
      flightNoFirst: row.flightNoFirst, flightDateFirst: row.flightDateFirst, origin: row.origin, destination: row.destination,
      transferStationFirst: '', replyStatus: CLAIM_REPLY_STATUS[row.claimId] || '0',
      remarkList: [], attachments: [], operationList: [], auditList: [], reasons: [], processRecordVO: {}
    }
    for (var k in ex) detail[k] = ex[k]
    return detail
  }
  function buildClaimMessageRow(row) {
    var ex = CLAIM_EXTRAS[row.claimId] || {}
    return {
      claimId: row.claimId, claimNo: row.claimNo, awbPrefix: row.awbPrefix, awbNo: row.awbNo,
      claimType: row.claimType, claimStatus: row.claimStatus, replyStatus: CLAIM_REPLY_STATUS[row.claimId] || '0',
      flightNoFirst: row.flightNoFirst, origin: row.origin, destination: row.destination,
      pieces: ex.pieces || 0, weight: ex.weight || 0, commodity: ex.commodity || ''
    }
  }
  var RATE_ROWS = [
    { id: 'RT20261215001', productCodeList: ['PVG-FRA-STD'], originCodeList: ['PVG'], destCodeList: ['FRA'], price: 21.0, salesPolicyCode: 'A01', commodityCodeList: ['GEN'], customerCodeList: ['ALL'], currencyCode: 'CNY', minCosts: 600, carrierFlightNoList: ['MU219'], aircraftType: 'B777F', startDate: daysFromNow(-5), endDate: daysFromNow(25), transAirport1: '', transAirport2: '', uldType: 'PMC', weightClass: '1000', weightType: '1', wideNarrow: '1', modelCodeList: ['B777F'], extraCodeList: [], flightWeekDays: '1234567', declareCharge: 50, chargeWeight: 45 },
    { id: 'RT20261215002', productCodeList: ['PVG-AMS-STD', 'PVG-FRA-STD'], originCodeList: ['PVG'], destCodeList: ['AMS', 'FRA'], price: 18.6, salesPolicyCode: 'A02', commodityCodeList: ['GEN'], customerCodeList: ['ALL'], currencyCode: 'CNY', minCosts: 500, carrierFlightNoList: ['MU711', 'MU771', 'KL1763'], aircraftType: 'B777F', startDate: daysFromNow(-10), endDate: daysFromNow(20), transAirport1: 'AMS', transAirport2: '', uldType: 'PMC', weightClass: '500', weightType: '1', wideNarrow: '1', modelCodeList: ['B777F', 'B787-9'], extraCodeList: ['燃油附加费另计'], flightWeekDays: '123456', declareCharge: 50, chargeWeight: 45 },
    { id: 'RT20261215003', productCodeList: ['PVG-LHR-EXP'], originCodeList: ['PVG'], destCodeList: ['LHR'], price: 24.8, salesPolicyCode: 'B01', commodityCodeList: ['GEN', 'PER'], customerCodeList: ['ALL'], currencyCode: 'CNY', minCosts: 800, carrierFlightNoList: ['MU551'], aircraftType: 'A350-900', startDate: daysFromNow(-3), endDate: daysFromNow(30), transAirport1: '', transAirport2: '', uldType: 'PMC', weightClass: '1000', weightType: '1', wideNarrow: '1', modelCodeList: ['A350-900'], extraCodeList: ['特快时效优先装载'], flightWeekDays: '1234567', declareCharge: 60, chargeWeight: 45 },
    { id: 'RT20261215004', productCodeList: ['HGH-AMS-EXP'], originCodeList: ['HGH'], destCodeList: ['AMS'], price: 22.4, salesPolicyCode: 'B02', commodityCodeList: ['GEN'], customerCodeList: ['ALL'], currencyCode: 'USD', minCosts: 700, carrierFlightNoList: ['MU711'], aircraftType: 'B777F', startDate: daysFromNow(-2), endDate: daysFromNow(28), transAirport1: '', transAirport2: '', uldType: 'PMC', weightClass: '300', weightType: '2', wideNarrow: '1', modelCodeList: ['B777F'], extraCodeList: [], flightWeekDays: '123456', declareCharge: 50, chargeWeight: 45 },
    { id: 'RT20261215005', productCodeList: ['PVG-EU-CHT', 'PVG-LAX-STD', 'PVG-ORD-SPC'], originCodeList: ['PVG'], destCodeList: ['FRA', 'LAX', 'ORD'], price: 19.2, salesPolicyCode: 'A03', commodityCodeList: ['GEN', 'SPC'], customerCodeList: ['ALL'], currencyCode: 'CNY', minCosts: 650, carrierFlightNoList: ['MU583', 'MU589'], aircraftType: 'B777F', startDate: daysFromNow(-7), endDate: daysFromNow(35), transAirport1: '', transAirport2: '', uldType: 'PAG', weightClass: '1000', weightType: '2', wideNarrow: '2', modelCodeList: ['B777F', 'B777-300ER'], extraCodeList: ['包机舱位需提前确认'], flightWeekDays: '1234567', declareCharge: 50, chargeWeight: 45 }
  ]

  // ============================== 字典 ==============================
  var DICTS = {
    RTM_WEIGHT_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '实重' },
      { dictionaryCode: '2', dictionaryValue: '体积重' }
    ],
    BBC_CURRENCY_TYPE: [
      { dictionaryCode: 'CNY', dictionaryValue: '人民币' },
      { dictionaryCode: 'USD', dictionaryValue: '美元' }
    ],
    RTM_CHECK_CARRIER_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '宽体机' },
      { dictionaryCode: '2', dictionaryValue: '窄体机' }
    ],
    CPC_FLT_BODY_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '宽体' },
      { dictionaryCode: '2', dictionaryValue: '窄体' }
    ],
    CNM_INTER_FLAG: [
      { dictionaryCode: 'I', dictionaryValue: '国际' },
      { dictionaryCode: 'D', dictionaryValue: '国内' }
    ],
    CNM_QA_CLAIM_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '预索赔' },
      { dictionaryCode: '2', dictionaryValue: '正式索赔' }
    ],
    CNM_QA_CARGO_TYPE: [
      { dictionaryCode: 'GEN', dictionaryValue: '普货' },
      { dictionaryCode: 'PER', dictionaryValue: '鲜活易腐' },
      { dictionaryCode: 'SPC', dictionaryValue: '特种货物' },
      { dictionaryCode: 'VAL', dictionaryValue: '贵重物品' }
    ],
    CSP_USER_TYPE: [
      { dictionaryCode: '0', dictionaryValue: '平台用户' },
      { dictionaryCode: '1', dictionaryValue: '企业用户' }
    ],
    CSP_CORP_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '货主' },
      { dictionaryCode: '2', dictionaryValue: '货运代理' },
      { dictionaryCode: '3', dictionaryValue: '货主兼代理' }
    ],
    CSP_CORP_AUTH_STATUS: [
      { dictionaryCode: '0', dictionaryValue: '待审核' },
      { dictionaryCode: '1', dictionaryValue: '已认证' },
      { dictionaryCode: '2', dictionaryValue: '已驳回' }
    ],
    CSP_CORP_APP_TYPE: [
      { dictionaryCode: 'API', dictionaryValue: 'API 接口' },
      { dictionaryCode: 'WEBHOOK', dictionaryValue: 'Webhook 回调' }
    ],
    CSP_CORP_APP_LEVEL: [
      { dictionaryCode: 'L1', dictionaryValue: 'L1 基础级' },
      { dictionaryCode: 'L2', dictionaryValue: 'L2 进阶级' },
      { dictionaryCode: 'L3', dictionaryValue: 'L3 高级' }
    ],
    CSP_CORP_APP_STATUS: [
      { dictionaryCode: 'Pending', dictionaryValue: '待审核' },
      { dictionaryCode: 'Approved', dictionaryValue: '已通过' },
      { dictionaryCode: 'Rejected', dictionaryValue: '已驳回' }
    ],
    CSP_CORP_APP_BUSINESS: [
      { dictionaryCode: 'Booking', dictionaryValue: '订舱' },
      { dictionaryCode: 'Billing', dictionaryValue: '账单' },
      { dictionaryCode: 'Tracking', dictionaryValue: '货物跟踪' }
    ],
    CSP_MENU_TYPE: [
      { dictionaryCode: 'M', dictionaryValue: '目录' },
      { dictionaryCode: 'C', dictionaryValue: '菜单' },
      { dictionaryCode: 'F', dictionaryValue: '按钮' }
    ],
    CSP_STATUS_OPTIONS: [
      { dictionaryCode: '1', dictionaryValue: '启用' },
      { dictionaryCode: '0', dictionaryValue: '禁用' }
    ],
    CSP_IF_OPTIONS: [
      { dictionaryCode: 'Y', dictionaryValue: '是' },
      { dictionaryCode: 'N', dictionaryValue: '否' }
    ],
    RTM_ULD_TYPE: [
      { dictionaryCode: 'PMC', dictionaryValue: 'PMC 集装板' },
      { dictionaryCode: 'PAG', dictionaryValue: 'PAG 集装板' },
      { dictionaryCode: 'PLA', dictionaryValue: 'PLA 集装板' }
    ],
    RTM_RATE_TYPE: [
      { dictionaryCode: 'PUB', dictionaryValue: '公布运价' },
      { dictionaryCode: 'AGR', dictionaryValue: '协议运价' }
    ],
    RTM_CHECK_WIDE_NARROW_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '宽体机' },
      { dictionaryCode: '2', dictionaryValue: '窄体机' }
    ],
    RTM_PUBLISH_STATUS: [
      { dictionaryCode: '0', dictionaryValue: '未发布' },
      { dictionaryCode: '1', dictionaryValue: '已发布' }
    ],
    CSP_NOTICE_TYPE: [
      { dictionaryCode: 'SYSTEM', dictionaryValue: '系统通知', englishDictionaryValue: 'System' },
      { dictionaryCode: 'BUSINESS', dictionaryValue: '业务通知', englishDictionaryValue: 'Business' }
    ],
    RTM_L2_AGM_TYPE: [
      { dictionaryCode: 'A01', dictionaryValue: '标准公布运价 A01' },
      { dictionaryCode: 'A02', dictionaryValue: '标准公布运价 A02' },
      { dictionaryCode: 'B01', dictionaryValue: '特惠公布运价 B01' }
    ],
    RTM_WORKFLOW_STATUS: [
      { dictionaryCode: '1', dictionaryValue: '待提交' },
      { dictionaryCode: '2', dictionaryValue: '审批中' },
      { dictionaryCode: '3', dictionaryValue: '已通过' },
      { dictionaryCode: '4', dictionaryValue: '已驳回' }
    ],
    CNM_QA_CLAIM_PRE_STATUS: [
      { dictionaryCode: '1', dictionaryValue: '已记录' },
      { dictionaryCode: '2', dictionaryValue: '处理中' },
      { dictionaryCode: '3', dictionaryValue: '已完成' }
    ],
    CNM_QA_CLAIM_FORMAL_STATUS: [
      { dictionaryCode: '1', dictionaryValue: '已记录' },
      { dictionaryCode: '2', dictionaryValue: '新案件' },
      { dictionaryCode: '3', dictionaryValue: '受理中' },
      { dictionaryCode: '4', dictionaryValue: '已回复' },
      { dictionaryCode: '5', dictionaryValue: '已提供赔付方案' },
      { dictionaryCode: '6', dictionaryValue: '达成和解' },
      { dictionaryCode: '9', dictionaryValue: '完成支付' }
    ],
    CNM_QA_CLAIM_REASON: [
      { dictionaryCode: '1', dictionaryValue: '货物破损' },
      { dictionaryCode: '2', dictionaryValue: '货物湿损' },
      { dictionaryCode: '3', dictionaryValue: '货物遗失' },
      { dictionaryCode: '4', dictionaryValue: '延误运输' }
    ],
    CNM_QA_CLAIMER_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '托运人' },
      { dictionaryCode: '2', dictionaryValue: '收货人' },
      { dictionaryCode: '3', dictionaryValue: '货代' },
      { dictionaryCode: '4', dictionaryValue: '保险代理人' },
      { dictionaryCode: '5', dictionaryValue: '其他' }
    ],
    CNM_QA_MATERIAL_TYPE: [
      { dictionaryCode: '1', dictionaryValue: '预索赔函' },
      { dictionaryCode: '2', dictionaryValue: '主运单' },
      { dictionaryCode: '3', dictionaryValue: '破损报告' },
      { dictionaryCode: '4', dictionaryValue: '少货报告' },
      { dictionaryCode: '5', dictionaryValue: '提货证明' },
      { dictionaryCode: '6', dictionaryValue: '其他材料' },
      { dictionaryCode: '7', dictionaryValue: '正式索赔函' },
      { dictionaryCode: '8', dictionaryValue: '权益转让书' },
      { dictionaryCode: '9', dictionaryValue: '委托函' },
      { dictionaryCode: '10', dictionaryValue: '商检报告' },
      { dictionaryCode: '11', dictionaryValue: '装箱单' },
      { dictionaryCode: '12', dictionaryValue: '商业发票' },
      { dictionaryCode: '13', dictionaryValue: '维修发票' },
      { dictionaryCode: '14', dictionaryValue: '货物销毁证明' },
      { dictionaryCode: '15', dictionaryValue: '破损照片' },
      { dictionaryCode: '16', dictionaryValue: '进/出口报关单' },
      { dictionaryCode: '17', dictionaryValue: '分运单' },
      { dictionaryCode: '18', dictionaryValue: '责任解除书' },
      { dictionaryCode: '19', dictionaryValue: '身份证' },
      { dictionaryCode: '20', dictionaryValue: '仓储费发票' },
      { dictionaryCode: '21', dictionaryValue: '其它关于损失的有效证明' },
      { dictionaryCode: '22', dictionaryValue: '赔付方案' }
    ],
    CNM_QA_MATERIAL_STATUS: [
      { dictionaryCode: '0', dictionaryValue: '待审核' },
      { dictionaryCode: '1', dictionaryValue: '已通过' },
      { dictionaryCode: '2', dictionaryValue: '已驳回' }
    ],
    CNM_QA_REPLY_STATUS: [
      { dictionaryCode: '0', dictionaryValue: '未回复' },
      { dictionaryCode: '1', dictionaryValue: '已回复' }
    ],
    SPC_BOOKING_ATTACHMENTS_TYPE: [
      { dictionaryCode: 'AWB', dictionaryValue: '运单/托运书' },
      { dictionaryCode: 'INVOICE', dictionaryValue: '商业发票' },
      { dictionaryCode: 'PACKING', dictionaryValue: '装箱单' },
      { dictionaryCode: 'PERMIT', dictionaryValue: '许可证/证明文件' },
      { dictionaryCode: 'OTHER', dictionaryValue: '其他附件' }
    ],
    SPC_BOOKING_CHANGE_TYPE: [
      { dictionaryCode: 'FLIGHT_UU', dictionaryValue: '航班 UU 变更' },
      { dictionaryCode: 'FLIGHT_TRANSFER', dictionaryValue: '航班转订' },
      { dictionaryCode: 'FLIGHT_EDIT', dictionaryValue: '航班修改' },
      { dictionaryCode: 'FLIGHT_CHANGE', dictionaryValue: '航班变更' },
      { dictionaryCode: 'CANCEL', dictionaryValue: '取消订舱' },
      { dictionaryCode: 'ULD_CHANGE', dictionaryValue: '板箱变更' },
      { dictionaryCode: 'OTHER', dictionaryValue: '其他变更' }
    ],
    SPC_BOOKING_CHANGE_APPLY_TYPE: [
      { dictionaryCode: 'FLIGHT_UU', dictionaryValue: '航班 UU 变更' },
      { dictionaryCode: 'FLIGHT_TRANSFER', dictionaryValue: '航班转订' },
      { dictionaryCode: 'FLIGHT_EDIT', dictionaryValue: '航班修改' }
    ],
    SPC_BOOKING_CHANGE_STATUS: [
      { dictionaryCode: 'APPLYING', dictionaryValue: '申请中' },
      { dictionaryCode: 'APPROVING', dictionaryValue: '审批中' },
      { dictionaryCode: 'AGREED', dictionaryValue: '已同意' },
      { dictionaryCode: 'REJECTED', dictionaryValue: '已拒绝' }
    ],
    SPC_BOOKING_CHANGE_SOURCE: [
      { dictionaryCode: 'CUSTOMER', dictionaryValue: '客户' },
      { dictionaryCode: 'AGENT', dictionaryValue: '代理' },
      { dictionaryCode: 'SYSTEM', dictionaryValue: '系统' }
    ]
  }

  // ============================== 请求解析 ==============================
  function parseQuery(search) {
    var out = {}
    var s = String(search || '').replace(/^\?/, '')
    if (!s) return out
    s.split('&').forEach(function (pair) {
      if (!pair) return
      var i = pair.indexOf('=')
      var k = i >= 0 ? pair.slice(0, i) : pair
      var v = i >= 0 ? pair.slice(i + 1) : ''
      try {
        k = decodeURIComponent(k.replace(/\+/g, ' '))
      } catch (e) {}
      try {
        v = decodeURIComponent(v.replace(/\+/g, ' '))
      } catch (e) {}
      var m = /^([^\[\]]+)\[([^\]]+)\]$/.exec(k)
      if (m) {
        if (!out[m[1]] || typeof out[m[1]] !== 'object') out[m[1]] = {}
        out[m[1]][m[2]] = v
      } else {
        out[k] = v
      }
    })
    return out
  }

  function parseBody(body, headers) {
    if (body == null) return {}
    if (typeof body === 'object' && !(typeof FormData !== 'undefined' && body instanceof FormData)) {
      return body
    }
    if (typeof body !== 'string') return {}
    var ct = ''
    for (var k in headers) {
      if (k && k.toLowerCase() === 'content-type') ct = String(headers[k] || '')
    }
    if (ct.indexOf('application/json') >= 0 || /^[\[{]/.test(body.trim())) {
      try {
        return JSON.parse(body)
      } catch (e) {
        return {}
      }
    }
    if (ct.indexOf('x-www-form-urlencoded') >= 0) {
      return parseQuery(body)
    }
    try {
      return JSON.parse(body)
    } catch (e) {
      return parseQuery(body)
    }
  }

  function parseUrl(raw) {
    var u
    try {
      u = new URL(raw, window.location.href)
    } catch (e) {
      return null
    }
    var p = u.pathname
    if (p.indexOf('/api/') === 0) p = p.slice(4)
    else if (p === '/api') p = '/'
    if (!/^\/(csp|csp-auth|portal-base)(\/|$)/.test(p)) return null
    var q = parseQuery(u.search)
    return { path: p, query: q, href: u.href, origin: u.origin }
  }

  // ============================== 业务处理器 ==============================
  function filterBookings(criteria) {
    criteria = criteria || {}
    return BOOKINGS.filter(function (bk) {
      var b = bk.base
      var seg = bk.segments[0] || {}
      if (criteria.awbPrefix && String(b.awbPrefix) !== String(criteria.awbPrefix)) return false
      if (criteria.awbNo && String(b.awbNo).indexOf(String(criteria.awbNo)) < 0) return false
      if (criteria.resId && String(b.resId).indexOf(String(criteria.resId)) < 0) return false
      if (criteria.origin && b.origin !== criteria.origin) return false
      if (criteria.dest && b.dest !== criteria.dest) return false
      if (criteria.status && seg.status !== criteria.status) return false
      if (criteria.flightNo && String(seg.flightNo).indexOf(String(criteria.flightNo)) < 0) return false
      if (criteria.carrierCode && seg.carrierCode !== criteria.carrierCode) return false
      if (criteria.flightDateBegin && seg.flightDate < criteria.flightDateBegin) return false
      if (criteria.flightDateEnd && seg.flightDate > criteria.flightDateEnd) return false
      if (criteria.cargoDesc && String(b.cargoDesc).indexOf(String(criteria.cargoDesc)) < 0) return false
      return true
    })
  }

  // ============================== 订舱申请 / OD 订舱 / 订舱变更 / 额度分配 支撑数据 ==============================
  var RES_SEQ = 100
  var ECM_SEQ = 1000
  var CHANGE_SEQ = 100
  var lastAllocateParent = ''
  function nextResId() {
    return 'BK' + fmtDate(new Date()).replace(/-/g, '') + String(800 + (++RES_SEQ))
  }
  function nextEcmId() {
    return 'ECM' + (++ECM_SEQ) + String(Date.now()).slice(-4)
  }
  function nextChangeId() {
    return 'CHG' + fmtDate(new Date()).replace(/-/g, '') + pad(++CHANGE_SEQ)
  }
  function numOr(v, fallback) {
    var n = Number(v)
    return v !== '' && v !== null && v !== undefined && isFinite(n) ? n : fallback
  }
  function digitsOf(v) {
    return String(v == null ? '' : v).replace(/\D/g, '')
  }

  // ---------- 附件（按订舱 resId 绑定） ----------
  var BOOKING_FILES = {
    BK20261215001: [
      { ecmFileId: 'ECM1001', viewFileName: '托运书-38492016.pdf', sourceFileName: '托运书.pdf', fileSize: 128640, attachmentType: 'AWB', recSubType: 'AWB', recType: 'BOOKING', createTime: timeFromNow(-3, '10:30') },
      { ecmFileId: 'ECM1002', viewFileName: '商业发票-38492016.pdf', sourceFileName: '商业发票.pdf', fileSize: 86420, attachmentType: 'INVOICE', recSubType: 'INVOICE', recType: 'BOOKING', createTime: timeFromNow(-3, '10:32') }
    ],
    BK20261215002: [
      { ecmFileId: 'ECM1003', viewFileName: '装箱单-38492020.pdf', sourceFileName: '装箱单.pdf', fileSize: 64210, attachmentType: 'PACKING', recSubType: 'PACKING', recType: 'BOOKING', createTime: timeFromNow(-3, '15:40') }
    ]
  }
  function fileStore(recId) {
    var key = String(recId || '')
    if (!BOOKING_FILES[key]) BOOKING_FILES[key] = []
    return BOOKING_FILES[key]
  }

  // ---------- 货物品码（扁平结构，parentCode 为 null 表示根节点） ----------
  var COMMODITIES = [
    { commodityCode: 'GEN', commodityNameCn: '普货', commodityNameEn: 'General Cargo', parentCode: null },
    { commodityCode: 'PER', commodityNameCn: '鲜活易腐', commodityNameEn: 'Perishables', parentCode: null },
    { commodityCode: 'SPC', commodityNameCn: '特种货物', commodityNameEn: 'Special Cargo', parentCode: null },
    { commodityCode: 'VAL', commodityNameCn: '贵重物品', commodityNameEn: 'Valuables', parentCode: null },
    { commodityCode: 'TEX', commodityNameCn: '服装配件', commodityNameEn: 'Garments & Accessories', parentCode: 'GEN' },
    { commodityCode: 'ELE', commodityNameCn: '电子元器件', commodityNameEn: 'Electronic Components', parentCode: 'GEN' },
    { commodityCode: 'FUR', commodityNameCn: '家具配件', commodityNameEn: 'Furniture Parts', parentCode: 'GEN' },
    { commodityCode: 'COS', commodityNameCn: '化妆品', commodityNameEn: 'Cosmetics', parentCode: 'GEN' },
    { commodityCode: 'MED', commodityNameCn: '医疗耗材', commodityNameEn: 'Medical Consumables', parentCode: 'PER' },
    { commodityCode: 'INS', commodityNameCn: '精密仪器', commodityNameEn: 'Precision Instruments', parentCode: 'VAL' }
  ]

  // ---------- 特种货物代码 ----------
  var SPLCODES = [
    { splCode: 'GEN', splNameCn: '普货', splNameEn: 'General Cargo', dangerous: 'N', highlightColor: 0, hostCode: '', sort: 1, status: 'Y' },
    { splCode: 'PER', splNameCn: '鲜活易腐', splNameEn: 'Perishables', dangerous: 'N', highlightColor: 1, hostCode: '', sort: 2, status: 'Y' },
    { splCode: 'VAL', splNameCn: '贵重物品', splNameEn: 'Valuables', dangerous: 'N', highlightColor: 1, hostCode: '', sort: 3, status: 'Y' },
    { splCode: 'DG', splNameCn: '危险品', splNameEn: 'Dangerous Goods', dangerous: 'Y', highlightColor: 2, hostCode: '', sort: 4, status: 'Y' },
    { splCode: 'AVI', splNameCn: '活体动物', splNameEn: 'Live Animals', dangerous: 'N', highlightColor: 1, hostCode: '', sort: 5, status: 'Y' },
    { splCode: 'TEM', splNameCn: '温控货物', splNameEn: 'Temperature Controlled', dangerous: 'N', highlightColor: 1, hostCode: '', sort: 6, status: 'Y' }
  ]

  // ---------- 订舱变更记录 ----------
  var BOOKING_CHANGES = [
    {
      changeId: 'CHG20261215001', resId: 'BK20261215001', awbPrefix: '112', awbNo: '38492016', origin: 'PVG', dest: 'FRA',
      depAirportCode: 'PVG', arrAirportCode: 'FRA', carrierCode: 'MU', flightNo: '219', flightDate: daysFromNow(3),
      changeType: 'FLIGHT_UU', changeReason: '客户临时调整出货计划，申请推迟一天航班', changeReply: '已同意，按新航班重新确认舱位',
      changeSource: 'CUSTOMER', status: 'AGREED', executeSuccess: true, executeRemark: '新航班 MU221 已确认舱位', createTime: timeFromNow(-1, '09:40'),
      changeRequestSnapshot: JSON.stringify({ carrierCode: 'MU', flightNo: '221', flightDate: daysFromNow(4) }),
      changeDetails: [
        { changeField: '航班号', oldValue: 'MU219', changeValue: 'MU221' },
        { changeField: '航班日期', oldValue: daysFromNow(3), changeValue: daysFromNow(4) }
      ]
    },
    {
      changeId: 'CHG20261215002', resId: 'BK20261215002', awbPrefix: '112', awbNo: '38492020', origin: 'HGH', dest: 'FRA',
      depAirportCode: 'HGH', arrAirportCode: 'FRA', carrierCode: 'MU', flightNo: '711', flightDate: daysFromNow(4),
      changeType: 'ULD_CHANGE', changeReason: '货物尺寸调整，申请变更板箱类型与数量', changeReply: '',
      changeSource: 'AGENT', status: 'APPROVING', executeSuccess: null, executeRemark: '', createTime: timeFromNow(-1, '11:20'),
      changeRequestSnapshot: JSON.stringify({ carrierCode: 'MU', flightNo: '711', flightDate: daysFromNow(4) }),
      changeDetails: [
        { changeField: '板箱类型', oldValue: 'PAG', changeValue: 'PMC' },
        { changeField: '板箱数量', oldValue: '1', changeValue: '2' }
      ]
    },
    {
      changeId: 'CHG20261215003', resId: 'BK20261215004', awbPrefix: '112', awbNo: '38492042', origin: 'PVG', dest: 'CDG',
      depAirportCode: 'PVG', arrAirportCode: 'CDG', carrierCode: 'MU', flightNo: '553', flightDate: daysFromNow(4),
      changeType: 'FLIGHT_CHANGE', changeReason: '客户申请改期至次日航班', changeReply: '已同意改期',
      changeSource: 'CUSTOMER', status: 'AGREED', executeSuccess: false, executeRemark: '新航班无剩余舱位，变更执行失败，已保留原航班', createTime: timeFromNow(-2, '14:05'),
      changeRequestSnapshot: JSON.stringify({ carrierCode: 'MU', flightNo: '553', flightDate: daysFromNow(5) }),
      changeDetails: [
        { changeField: '航班日期', oldValue: daysFromNow(4), changeValue: daysFromNow(5) }
      ]
    },
    {
      changeId: 'CHG20261214004', resId: 'BK20261215003', awbPrefix: '112', awbNo: '38492031', origin: 'PVG', dest: 'LAX',
      depAirportCode: 'PVG', arrAirportCode: 'LAX', carrierCode: 'MU', flightNo: '583', flightDate: daysFromNow(5),
      changeType: 'CANCEL', changeReason: '客户申请取消订舱', changeReply: '货物已入仓，暂不支持取消订舱',
      changeSource: 'CUSTOMER', status: 'REJECTED', executeSuccess: null, executeRemark: '', createTime: timeFromNow(-3, '10:12'),
      changeRequestSnapshot: JSON.stringify({ carrierCode: 'MU', flightNo: '583', flightDate: daysFromNow(5) }),
      changeDetails: [
        { changeField: '订舱状态', oldValue: '已确认舱位', changeValue: '申请取消订舱' }
      ]
    },
    {
      changeId: 'CHG20261214005', resId: 'BK20261215005', awbPrefix: '112', awbNo: '38492053', origin: 'CAN', dest: 'CDG',
      depAirportCode: 'CAN', arrAirportCode: 'CDG', carrierCode: 'CZ', flightNo: '347', flightDate: daysFromNow(4),
      changeType: 'FLIGHT_UU', changeReason: '航司计划调整，系统自动发起航班变更申请', changeReply: '',
      changeSource: 'SYSTEM', status: 'APPLYING', executeSuccess: null, executeRemark: '', createTime: timeFromNow(-1, '16:40'),
      changeRequestSnapshot: JSON.stringify({ carrierCode: 'CZ', flightNo: '349', flightDate: daysFromNow(4) }),
      changeDetails: [
        { changeField: '航班号', oldValue: 'CZ347', changeValue: 'CZ349' }
      ]
    },
    {
      changeId: 'CHG20261213006', resId: 'BK20261215006', awbPrefix: '112', awbNo: '38492064', origin: 'PVG', dest: 'ORD',
      depAirportCode: 'PVG', arrAirportCode: 'ORD', carrierCode: 'MU', flightNo: '589', flightDate: daysFromNow(6),
      changeType: 'OTHER', changeReason: '订舱联系人信息变更', changeReply: '已同意变更联系人信息',
      changeSource: 'AGENT', status: 'AGREED', executeSuccess: true, executeRemark: '联系人信息已更新', createTime: timeFromNow(-2, '09:30'),
      changeRequestSnapshot: JSON.stringify({ carrierCode: 'MU', flightNo: '589', flightDate: daysFromNow(6) }),
      changeDetails: [
        { changeField: '联系人', oldValue: '张伟', changeValue: '李娜' }
      ]
    }
  ]
  function filterBookingChanges(criteria) {
    criteria = criteria || {}
    return BOOKING_CHANGES.filter(function (it) {
      if (criteria.awbPrefix && String(it.awbPrefix) !== String(criteria.awbPrefix)) return false
      if (criteria.awbNo && String(it.awbNo).indexOf(String(criteria.awbNo)) < 0) return false
      if (criteria.depAirportCode && it.depAirportCode !== String(criteria.depAirportCode).toUpperCase()) return false
      if (criteria.arrAirportCode && it.arrAirportCode !== String(criteria.arrAirportCode).toUpperCase()) return false
      if (criteria.flightNo && String(it.flightNo).indexOf(String(criteria.flightNo).toUpperCase()) < 0) return false
      if (criteria.carrierCode && String(it.carrierCode).toUpperCase() !== String(criteria.carrierCode).toUpperCase()) return false
      if (criteria.flightDateBegin && it.flightDate < criteria.flightDateBegin) return false
      if (criteria.flightDateEnd && it.flightDate > criteria.flightDateEnd) return false
      if (criteria.changeType && it.changeType !== criteria.changeType) return false
      if (criteria.changeSource && it.changeSource !== criteria.changeSource) return false
      if (criteria.status && it.status !== criteria.status) return false
      return true
    })
  }

  // ---------- 运价 / 预估费用 ----------
  var DEST_PRICE_MAP = { FRA: 21.0, AMS: 18.6, LHR: 24.8, CDG: 19.8, LAX: 23.5, ORD: 20.4, HKG: 16.5, NRT: 17.5, ICN: 15.8, BKK: 14.2, SIN: 15.2, JFK: 25.6 }
  function priceForDest(dest) {
    return (DEST_PRICE_MAP && DEST_PRICE_MAP[String(dest || '').toUpperCase()]) || 20.0
  }
  var SALES_POLICY_CODES = [
    { salesPolicyCode: 'A01', salesPolicyCodeName: '标准运价 A01' },
    { salesPolicyCode: 'A02', salesPolicyCodeName: '标准运价 A02' },
    { salesPolicyCode: 'A05', salesPolicyCodeName: '标准运价 A05' },
    { salesPolicyCode: 'B01', salesPolicyCodeName: '特惠运价 B01' },
    { salesPolicyCode: 'B02', salesPolicyCodeName: '特惠运价 B02' },
    { salesPolicyCode: 'C01', salesPolicyCodeName: '标准运价 C01' },
    { salesPolicyCode: 'C03', salesPolicyCodeName: '联程转运 C03' },
    { salesPolicyCode: 'C05', salesPolicyCodeName: '标准运价 C05' }
  ]
  function buildRateRow(base, segments) {
    base = base || {}
    segments = Array.isArray(segments) ? segments : []
    var first = segments[0] || {}
    var route = [base.origin, base.transfer1, base.transfer2, base.transfer3, base.dest].filter(function (x) { return !!x }).join('-')
    if (route.indexOf('-') < 0 && segments.length) {
      route = [segments[0].depAirportCode].concat(segments.slice(0, -1).map(function (s) { return s.arrAirportCode })).concat([segments[segments.length - 1].arrAirportCode]).join('-')
    }
    var price = priceForDest(base.dest)
    var sph = (Array.isArray(base.sphcd) ? base.sphcd : []).map(function (x) { return String(x).toUpperCase() })
    if (sph.indexOf('PER') >= 0) price = Math.round((price + 1.5) * 10) / 10
    if (sph.indexOf('VAL') >= 0) price = Math.round((price + 3) * 10) / 10
    if (sph.indexOf('DG') >= 0 || sph.indexOf('AVI') >= 0 || sph.indexOf('TEM') >= 0) price = Math.round((price + 2.5) * 10) / 10
    var cw = numOr(base.chargeWeight, numOr(base.weight, 0)) || 1
    var fee = Math.round(cw * price) + 50
    var code = first.salesPolicyCode || 'A01'
    var name = first.salesPolicyCodeName || '标准运价 A01'
    var rateClass = 'Q'
    if (sph.indexOf('VAL') >= 0) rateClass = 'S'
    else if (sph.indexOf('PER') >= 0 || sph.indexOf('DG') >= 0 || sph.indexOf('AVI') >= 0 || sph.indexOf('TEM') >= 0) rateClass = 'C'
    return {
      agmCode: 'AGM-' + (route || 'STD'),
      route: route || '-',
      salesPolicy: code,
      salesPolicyName: name,
      salesPolicyCode: code,
      salesPolicyCodeName: name,
      price: price,
      fee: fee,
      rateClass: rateClass,
      weightType: '实重',
      commodityName: base.cargoDesc || '普货',
      sphcd: sph.length ? sph.join('/') : 'GEN',
      currency: 'CNY',
      otherRestrictions: '燃油附加费另计；最低收费以系统计算为准'
    }
  }

  // ---------- 订舱保存（新增 / 修改共用） ----------
  function normalizeSegment(s, resId, idx) {
    var seg = clone(s || {})
    var dep = seg.depAirportCode || seg.depAirport || ''
    var arr = seg.arrAirportCode || seg.arrAirport || ''
    seg.segmentId = seg.segmentId || (Number(digitsOf(resId)) * 10 + (idx + 1))
    seg.depAirportCode = dep
    seg.arrAirportCode = arr
    seg.depAirportCity = seg.depAirportCity || dep
    seg.arrAirportCity = seg.arrAirportCity || arr
    seg.carrierCode = seg.carrierCode || seg.airline || ''
    seg.flightNo = String(seg.flightNo || '')
    seg.actype = seg.actype || seg.actypeCode || ''
    seg.actypeCode = seg.actypeCode || seg.actype
    if (!seg.flightDate) seg.flightDate = seg.depDt ? String(seg.depDt).slice(0, 10) : daysFromNow(1)
    seg.depTime = seg.depTime && seg.depTime !== '--' ? seg.depTime : (seg.depDtLocal ? String(seg.depDtLocal).slice(11, 16) : '')
    seg.arrTime = seg.arrTime && seg.arrTime !== '--' ? seg.arrTime : (seg.arrDtLocal ? String(seg.arrDtLocal).slice(11, 16) : '')
    if (!seg.status) seg.status = 'NN'
    if (!seg.optStatus) seg.optStatus = 'ADD'
    seg.reqPieces = numOr(seg.reqPieces, 0)
    seg.reqWeight = numOr(seg.reqWeight, 0)
    seg.reqVolume = numOr(seg.reqVolume, 0)
    seg.reqChargeWeight = numOr(seg.reqChargeWeight, seg.reqWeight)
    if (seg.cfmPieces === undefined || seg.cfmPieces === null) seg.cfmPieces = seg.status === 'SS' ? seg.reqPieces : 0
    if (seg.cfmWeight === undefined || seg.cfmWeight === null) seg.cfmWeight = seg.status === 'SS' ? seg.reqWeight : 0
    if (seg.cfmVolume === undefined || seg.cfmVolume === null) seg.cfmVolume = seg.status === 'SS' ? seg.reqVolume : 0
    if (!seg.std && seg.flightDate && seg.depTime) seg.std = seg.flightDate + ' ' + seg.depTime
    if (!seg.sta && seg.flightDate && seg.arrTime) seg.sta = seg.flightDate + ' ' + seg.arrTime
    seg.salesPolicyCode = seg.salesPolicyCode || ''
    seg.salesPolicyCodeName = seg.salesPolicyCodeName || ''
    seg.bookedTime = seg.bookedTime || fmtDateTime(new Date())
    return seg
  }
  function saveBookingFromPayload(params) {
    params = params || {}
    var pbase = params.base || {}
    var existing = pbase.resId ? findBookingById(pbase.resId) : null
    var resId = existing ? existing.base.resId : nextResId()
    var rawSegs = Array.isArray(params.segments) ? params.segments : (existing ? existing.segments : [])
    var segs = rawSegs
      .filter(function (s) { return s && s.optStatus !== 'DEL' && s.status !== 'XX' })
      .map(function (s, i) { return normalizeSegment(s, resId, i) })
    var prev = existing ? existing.base : {}
    var awbPrefix = digitsOf(pick(pbase, ['awbPrefix'])) || prev.awbPrefix || '112'
    var awbNo = digitsOf(pick(pbase, ['awbNo'])) || prev.awbNo || ''
    var cargoDesc = pick(pbase, ['cargoDesc']) || prev.cargoDesc || '普货'
    var origin = pick(pbase, ['origin']) || prev.origin || (segs[0] ? segs[0].depAirportCode : '')
    var dest = pick(pbase, ['dest']) || prev.dest || (segs.length ? segs[segs.length - 1].arrAirportCode : '')
    var pieces = numOr(pick(pbase, ['pieces']), numOr(prev.pieces, 0))
    var weight = numOr(pick(pbase, ['weight']), numOr(prev.weight, 0))
    var volume = numOr(pick(pbase, ['volume']), numOr(prev.volume, 0))
    var chargeWeight = numOr(pick(pbase, ['chargeWeight']), numOr(prev.chargeWeight, weight))
    var remarks = pick(pbase, ['remarks', 'remark'])
    if (remarks === undefined) remarks = prev.remarks || ''
    var sphcd = Array.isArray(pbase.sphcd) && pbase.sphcd.length ? pbase.sphcd.slice() : (prev.sphcd ? prev.sphcd.slice() : ['GEN'])
    var hasSs = segs.some(function (s) { return s.status === 'SS' })
    var fee = Math.round(chargeWeight * priceForDest(dest)) + 50
    var base = {
      resId: resId,
      awbPrefix: awbPrefix,
      awbNo: awbNo,
      origin: origin,
      dest: dest,
      pieces: pieces,
      weight: weight,
      volume: volume,
      chargeWeight: chargeWeight,
      sphcd: sphcd,
      cargoDesc: cargoDesc,
      commodityCode: pick(pbase, ['commodityCode']) || prev.commodityCode || cargoCodeOf(cargoDesc),
      dimsDesc: Array.isArray(pbase.dimsDesc) ? pbase.dimsDesc.slice() : (prev.dimsDesc || []),
      dimsDescStr: pick(pbase, ['dimsDescStr']) || prev.dimsDescStr || '',
      density: numOr(pick(pbase, ['density']), numOr(prev.density, 0)),
      remarks: remarks,
      remark: remarks,
      productCode: pick(pbase, ['productCode']) || prev.productCode || '',
      parentResId: pbase.parentResId !== undefined ? pbase.parentResId : (prev.parentResId || null),
      transfer1: pbase.transfer1 !== undefined ? pbase.transfer1 : (prev.transfer1 || ''),
      transfer2: pbase.transfer2 !== undefined ? pbase.transfer2 : (prev.transfer2 || ''),
      transfer3: pbase.transfer3 !== undefined ? pbase.transfer3 : (prev.transfer3 || ''),
      udp: pick(pbase, ['udp']) !== undefined ? pick(pbase, ['udp']) : (prev.udp || ''),
      mdp: pick(pbase, ['mdp']) !== undefined ? pick(pbase, ['mdp']) : (prev.mdp || ''),
      ldp: pick(pbase, ['ldp']) !== undefined ? pick(pbase, ['ldp']) : (prev.ldp || ''),
      ldc: pick(pbase, ['ldc']) !== undefined ? pick(pbase, ['ldc']) : (prev.ldc || ''),
      awbStatusText: hasSs ? '已确认舱位' : '已订舱',
      charterFlag: prev.charterFlag || '否',
      uldFlag: pick(pbase, ['uldFlag']) || prev.uldFlag || 'N',
      uldNumber: pick(pbase, ['uldNumber']) || prev.uldNumber || '',
      uldOwner: pick(pbase, ['uldOwner']) || prev.uldOwner || '',
      uldType: pick(pbase, ['uldType']) || prev.uldType || '',
      uldDesc: pick(pbase, ['uldDesc']) || prev.uldDesc || '',
      loadVolume: prev.loadVolume || Math.round(volume * 1000 * 1.15),
      loadVolumeUnit: 'dm³',
      createdAt: prev.createdAt || fmtDateTime(new Date()),
      flightDate: segs[0] ? segs[0].flightDate : prev.flightDate || daysFromNow(1)
    }
    var newBk = {
      base: base,
      segments: segs,
      awbCalculateResultVO: {
        fee: fee,
        currency: 'CNY',
        saleFee: Math.round(fee * 0.86),
        otherFee: fee - Math.round(fee * 0.86),
        totalFee: fee
      },
      warehouse: existing ? existing.warehouse : {
        atcTime: '',
        deliveryAddr: '浦东机场西货运区 2 号货站',
        tdaTime: '',
        destAddr: dest + ' 机场货站'
      }
    }
    if (existing) {
      var idx = BOOKINGS.indexOf(existing)
      if (idx >= 0) BOOKINGS.splice(idx, 1, newBk)
    } else {
      BOOKINGS.unshift(newBk)
    }
    if (Array.isArray(params.fileInformation) && params.fileInformation.length) {
      BOOKING_FILES[String(resId)] = params.fileInformation.map(function (f) {
        var type = f.attachmentType || f.recSubType || 'OTHER'
        return {
          ecmFileId: f.ecmFileId || nextEcmId(),
          viewFileName: f.viewFileName || f.fileName || ('附件-' + type + '.pdf'),
          sourceFileName: f.sourceFileName || f.viewFileName || f.fileName || '附件.pdf',
          fileSize: f.fileSize || 2048,
          attachmentType: type,
          recSubType: f.recSubType || type,
          recType: f.recType || 'BOOKING',
          createTime: f.createTime || fmtDateTime(new Date())
        }
      })
    }
    return clone(newBk)
  }

  // ---------- 额度分配（无转有） ----------
  function buildSubBooking(parentBk, alloc) {
    var pb = parentBk.base
    var subResId = alloc.resId || nextResId()
    var segs = parentBk.segments.map(function (s, i) {
      var seg = clone(s)
      seg.segmentId = ''
      seg.reqPieces = numOr(alloc.pieces, seg.reqPieces)
      seg.reqWeight = numOr(alloc.weight, seg.reqWeight)
      seg.reqVolume = numOr(alloc.volume, seg.reqVolume)
      seg.reqChargeWeight = numOr(alloc.chargeWeight, seg.reqChargeWeight || seg.reqWeight)
      seg.status = 'SS'
      return normalizeSegment(seg, subResId, i)
    })
    var cargoDesc = alloc.cargoDesc || pb.cargoDesc
    return {
      base: {
        resId: subResId,
        awbPrefix: digitsOf(alloc.awbPrefix) || pb.awbPrefix,
        awbNo: digitsOf(alloc.awbNo),
        origin: pb.origin,
        dest: alloc.dest || pb.dest,
        pieces: numOr(alloc.pieces, 0),
        weight: numOr(alloc.weight, 0),
        volume: numOr(alloc.volume, 0),
        chargeWeight: numOr(alloc.chargeWeight, numOr(alloc.weight, 0)),
        sphcd: Array.isArray(alloc.sphcd) && alloc.sphcd.length ? alloc.sphcd.slice() : (pb.sphcd || ['GEN']).slice(),
        cargoDesc: cargoDesc,
        commodityCode: cargoCodeOf(cargoDesc),
        dimsDesc: Array.isArray(alloc.dimsDesc) ? alloc.dimsDesc : [],
        remarks: alloc.remarks || '',
        remark: alloc.remarks || '',
        productCode: pb.productCode,
        parentResId: pb.resId,
        awbStatusText: '已确认舱位',
        flightDate: segs[0] ? segs[0].flightDate : pb.flightDate,
        createdAt: fmtDateTime(new Date())
      },
      segments: segs
    }
  }
  function buildAllocateState(parentBk, allocates) {
    var pb = parentBk.base
    var rawList = (Array.isArray(allocates) ? allocates : []).filter(function (a) { return a && (digitsOf(a.awbNo) || digitsOf(a.waybillNumber)) })
    var errAllocates = []
    var okAllocates = []
    if (!Array.isArray(pb.sphcd)) pb.sphcd = ['GEN']
    rawList.forEach(function (a) {
      var item = clone(a)
      var full = digitsOf(item.waybillNumber)
      if (!item.awbPrefix && !item.awbNo && full.length >= 11) {
        item.awbPrefix = full.slice(0, 3)
        item.awbNo = full.slice(3, 11)
      }
      item.awbPrefix = digitsOf(item.awbPrefix)
      item.awbNo = digitsOf(item.awbNo)
      delete item.dimsDescStr
      delete item.waybillNumber
      item.parentResId = pb.resId
      item.sphcd = Array.isArray(item.sphcd) && item.sphcd.length ? item.sphcd : pb.sphcd.slice()
      item.fileInformation = Array.isArray(item.fileInformation) ? item.fileInformation : []
      item.dest = item.dest || pb.dest
      item.cargoDesc = item.cargoDesc || pb.cargoDesc
      item.errMsg = null
      var dup = findBookingByAwb(item.awbPrefix, item.awbNo)
      if (dup && String(dup.base.resId) !== String(pb.resId)) {
        item.errMsg = '该运单号已存在订舱记录'
      }
      if (item.errMsg) {
        item.waybillNumber = item.awbPrefix + item.awbNo
        errAllocates.push(item)
      } else {
        okAllocates.push(item)
      }
    })
    var subBookings = okAllocates.map(function (a) { return buildSubBooking(parentBk, a) })
    return {
      bookingDTO: {
        base: clone(pb),
        segments: clone(parentBk.segments),
        confirmed: okAllocates.length > 0 && errAllocates.length === 0
      },
      capacityInfo: parentBk.segments.map(function (seg) {
        return {
          depAirport: seg.depAirportCode,
          arrAirport: seg.arrAirportCode,
          remainPieces: 80,
          remainWeight: 12000,
          remainVolume: 60,
          cfmPieces: seg.cfmPieces || seg.reqPieces || 0,
          cfmWeight: seg.cfmWeight || seg.reqWeight || 0,
          cfmVolume: seg.cfmVolume || seg.reqVolume || 0
        }
      }),
      errorAllocates: errAllocates,
      subBookings: subBookings,
      rateInfo: buildRateRow(pb, parentBk.segments)
    }
  }

  // ---------- OD 订舱：航班 / 航线 / 产品 ----------
  var OD_FLIGHTS = {
    MU219: { airline: 'MU', flightNo: '219', actypeCode: '77F', aircraft: 'B777F', dep: 'PVG', arr: 'FRA', depTime: '02:15', arrTime: '08:40', arrDayOffset: 0, duration: 385 },
    MU221: { airline: 'MU', flightNo: '221', actypeCode: '77F', aircraft: 'B777F', dep: 'PVG', arr: 'FRA', depTime: '14:30', arrTime: '20:55', arrDayOffset: 0, duration: 385 },
    MU771: { airline: 'MU', flightNo: '771', actypeCode: '789', aircraft: 'B787-9', dep: 'PVG', arr: 'AMS', depTime: '09:40', arrTime: '14:30', arrDayOffset: 0, duration: 290 },
    MU791: { airline: 'MU', flightNo: '791', actypeCode: '77F', aircraft: 'B777F', dep: 'PVG', arr: 'AMS', depTime: '21:10', arrTime: '02:05', arrDayOffset: 1, duration: 295 },
    KL1763: { airline: 'KL', flightNo: '1763', actypeCode: '73F', aircraft: 'B737-800F', dep: 'AMS', arr: 'FRA', depTime: '15:20', arrTime: '16:15', arrDayOffset: 0, duration: 55 },
    KL1767: { airline: 'KL', flightNo: '1767', actypeCode: '73F', aircraft: 'B737-800F', dep: 'AMS', arr: 'FRA', depTime: '20:05', arrTime: '21:10', arrDayOffset: 0, duration: 65 },
    KL1243: { airline: 'KL', flightNo: '1243', actypeCode: '333', aircraft: 'A330-300', dep: 'AMS', arr: 'CDG', depTime: '10:15', arrTime: '11:30', arrDayOffset: 0, duration: 75 },
    KL1245: { airline: 'KL', flightNo: '1245', actypeCode: '77W', aircraft: 'B777-300ER', dep: 'AMS', arr: 'CDG', depTime: '18:40', arrTime: '19:55', arrDayOffset: 0, duration: 75 },
    MU551: { airline: 'MU', flightNo: '551', actypeCode: '359', aircraft: 'A350-900', dep: 'PVG', arr: 'LHR', depTime: '11:55', arrTime: '17:10', arrDayOffset: 0, duration: 315 },
    MU553: { airline: 'MU', flightNo: '553', actypeCode: '77W', aircraft: 'B777-300ER', dep: 'PVG', arr: 'CDG', depTime: '13:05', arrTime: '18:50', arrDayOffset: 0, duration: 345 },
    MU561: { airline: 'MU', flightNo: '561', actypeCode: '77F', aircraft: 'B777F', dep: 'PVG', arr: 'CDG', depTime: '23:55', arrTime: '05:40', arrDayOffset: 1, duration: 345 },
    MU583: { airline: 'MU', flightNo: '583', actypeCode: '77W', aircraft: 'B777-300ER', dep: 'PVG', arr: 'LAX', depTime: '18:20', arrTime: '14:05', arrDayOffset: 0, duration: 740 },
    MU589: { airline: 'MU', flightNo: '589', actypeCode: '77F', aircraft: 'B777F', dep: 'PVG', arr: 'ORD', depTime: '07:35', arrTime: '06:50', arrDayOffset: 0, duration: 795 },
    MU711: { airline: 'MU', flightNo: '711', actypeCode: '77F', aircraft: 'B777F', dep: 'HGH', arr: 'AMS', depTime: '23:30', arrTime: '05:20', arrDayOffset: 1, duration: 350 },
    CZ347: { airline: 'CZ', flightNo: '347', actypeCode: '77F', aircraft: 'B777F', dep: 'CAN', arr: 'CDG', depTime: '03:10', arrTime: '09:25', arrDayOffset: 0, duration: 435 },
    CZ307: { airline: 'CZ', flightNo: '307', actypeCode: '359', aircraft: 'A350-900', dep: 'CAN', arr: 'AMS', depTime: '12:30', arrTime: '17:45', arrDayOffset: 0, duration: 435 },
    CA771: { airline: 'CA', flightNo: '771', actypeCode: '74N', aircraft: 'B747-8F', dep: 'SZX', arr: 'FRA', depTime: '01:50', arrTime: '08:05', arrDayOffset: 0, duration: 435 }
  }
  var OD_ROUTE_DEFS = [
    ['MU219'],
    ['MU221'],
    ['MU771', 'KL1763'],
    ['MU771', 'KL1767'],
    ['MU791', 'KL1243'],
    ['MU791', 'KL1245'],
    ['MU771'],
    ['MU791'],
    ['MU551'],
    ['MU553'],
    ['MU561'],
    ['MU583'],
    ['MU589'],
    ['MU711'],
    ['MU711', 'KL1763'],
    ['MU711', 'KL1767'],
    ['CZ347'],
    ['CZ307'],
    ['CA771'],
    ['KL1763'],
    ['KL1767'],
    ['KL1243'],
    ['KL1245']
  ]
  function odSegDateTime(date, offset, time) {
    return addDays(date, offset) + ' ' + time
  }
  function odMaterializeSegments(defKeys, date) {
    var segs = []
    for (var i = 0; i < defKeys.length; i++) {
      var f = OD_FLIGHTS[defKeys[i]]
      if (!f) continue
      var depLocal = odSegDateTime(date, 0, f.depTime)
      var arrLocal = odSegDateTime(date, f.arrDayOffset, f.arrTime)
      var policyCode = defKeys.length > 1 ? 'C03' : 'A01'
      var policyName = defKeys.length > 1 ? '联程转运 C03' : '标准运价 A01'
      segs.push({
        airline: f.airline,
        carrierCode: f.airline,
        flightNo: f.flightNo,
        actypeCode: f.actypeCode,
        aircraft: f.aircraft,
        depAirportCode: f.dep,
        arrAirportCode: f.arr,
        depDt: depLocal,
        arrDt: arrLocal,
        depDtLocal: depLocal,
        arrDtLocal: arrLocal,
        depDtUtc: fmtDateTime(new Date(parseLocalDateTime(depLocal).getTime() - 8 * 3600000)),
        arrDtUtc: fmtDateTime(new Date(parseLocalDateTime(arrLocal).getTime() - 8 * 3600000)),
        duration: f.duration,
        connectionTime: null,
        lineFlag: 'I',
        flightDate: date,
        salesPolicyCode: policyCode,
        salesPolicyCodeName: policyName
      })
    }
    for (var j = 0; j < segs.length - 1; j++) {
      var diff = Math.round((parseLocalDateTime(segs[j + 1].depDtLocal) - parseLocalDateTime(segs[j].arrDtLocal)) / 60000)
      segs[j].connectionTime = diff > 0 ? diff : 0
    }
    return segs
  }
  var OD_GENERIC_PRODUCTS = {
    EXPRESS: { productName: '极速达', badge: '极', badgeTheme: 'orange', brief: '最快送达', add: 5, minOrder: '100KG 起' },
    ONTIME: { productName: '准时达', badge: '准', badgeTheme: 'blue', brief: '准点保障', add: 2, minOrder: '200KG 起' },
    STANDARD: { productName: '标准普货', badge: '普', badgeTheme: 'gray', brief: '经济实惠', add: 0, minOrder: '500KG 起' },
    BOARD: { productName: '包板优选', badge: '板', badgeTheme: 'teal', brief: '整板优先', add: -1, minOrder: '1 板 起' }
  }
  function odProductsFor(chainStr, dest) {
    var basePrice = priceForDest(dest)
    var products = []
    var seen = {}
    PRODUCTS.forEach(function (p) {
      if (seen[p.productCode]) return
      var hit = (p.routeList || []).some(function (r) { return r.flightVoyage === chainStr })
      if (!hit) return
      seen[p.productCode] = true
      var exp = p.productSubClassCode === 'EXP'
      var spc = p.productSubClassCode === 'SPC'
      var cht = p.productSubClassCode === 'CHT'
      products.push({
        productCode: p.productCode,
        productName: p.productName,
        badge: exp ? '快' : cht ? '包' : spc ? '特' : '普',
        badgeTheme: exp ? 'orange' : cht ? 'teal' : spc ? 'teal' : 'gray',
        brief: p.applyCondition || '标准普货产品',
        price: spc ? Math.round((basePrice + 3) * 10) / 10 : exp ? Math.round((basePrice + 4) * 10) / 10 : basePrice,
        unit: '元/KG',
        minOrder: exp ? '100KG 起' : spc ? '200KG 起' : '500KG 起'
      })
    })
    Object.keys(OD_GENERIC_PRODUCTS).forEach(function (code) {
      if (seen[code]) return
      seen[code] = true
      var meta = OD_GENERIC_PRODUCTS[code]
      products.push({
        productCode: code,
        productName: meta.productName,
        badge: meta.badge,
        badgeTheme: meta.badgeTheme,
        brief: meta.brief,
        price: Math.round((basePrice + meta.add) * 10) / 10,
        unit: '元/KG',
        minOrder: meta.minOrder
      })
    })
    return products
  }
  function odSearchRoutes(criteria, orders) {
    criteria = criteria || {}
    var dep = criteria.depAirportCode ? String(criteria.depAirportCode).toUpperCase() : ''
    var arr = criteria.arrAirportCode ? String(criteria.arrAirportCode).toUpperCase() : ''
    var date = criteria.departureDate || daysFromNow(0)
    var list = []
    OD_ROUTE_DEFS.forEach(function (def, idx) {
      var segs = odMaterializeSegments(def, date)
      if (!segs.length) return
      var first = segs[0]
      var last = segs[segs.length - 1]
      if (dep && first.depAirportCode !== dep) return
      if (arr && last.arrAirportCode !== arr) return
      var pts = def.map(function (key) { return OD_FLIGHTS[key].dep })
      pts.push(last.arrAirportCode)
      var chainStr = pts.join('-')
      list.push({
        id: 'OD-' + date.replace(/-/g, '') + '-' + (idx + 1),
        segments: segs,
        totalDurationMinutes: segs.reduce(function (sum, s) { return sum + (s.duration || 0) + (s.connectionTime || 0) }, 0),
        totalFlown: segs.reduce(function (sum, s) { return sum + (s.duration || 0) }, 0),
        flightCount: segs.length,
        matchProduct: true,
        routeStr: chainStr,
        products: odProductsFor(chainStr, arr || last.arrAirportCode)
      })
    })
    if (criteria.carrierCode) {
      var cc = String(criteria.carrierCode).toUpperCase()
      list = list.filter(function (r) { return r.segments.some(function (s) { return s.carrierCode === cc }) })
    }
    if (criteria.flightNo) {
      var fn = String(criteria.flightNo).toUpperCase().replace(/\s/g, '')
      list = list.filter(function (r) {
        return r.segments.some(function (s) {
          return String(s.carrierCode + s.flightNo) === fn || String(s.flightNo).indexOf(fn) >= 0
        })
      })
    }
    if (criteria.productCode) {
      var pc = String(criteria.productCode)
      list = list.filter(function (r) { return r.products.some(function (p) { return p.productCode === pc }) })
    }
    if (criteria.ifDirect === 'Y') list = list.filter(function (r) { return r.flightCount === 1 })
    if (criteria.ifDirect === 'N') list = list.filter(function (r) { return r.flightCount > 1 })
    var vias = criteria.viaAirports
    if (vias && !Array.isArray(vias)) vias = [vias]
    if (vias && vias.length) {
      vias = vias.map(function (v) { return String(v).toUpperCase() })
      list = list.filter(function (r) {
        var mids = r.segments.slice(0, -1).map(function (s) { return s.arrAirportCode })
        return vias.every(function (v) { return mids.indexOf(v) >= 0 })
      })
    }
    if (Array.isArray(orders) && orders.length) {
      list.sort(function (a, b) {
        for (var i = 0; i < orders.length; i++) {
          var o = orders[i] || {}
          var col = o.column
          var va
          var vb
          if (col === 'total_duration') { va = a.totalDurationMinutes; vb = b.totalDurationMinutes }
          else if (col === 'dep_dt') { va = a.segments[0].depDtLocal; vb = b.segments[0].depDtLocal }
          else if (col === 'total_flown') { va = a.totalFlown; vb = b.totalFlown }
          else if (col === 'flight_count') { va = a.flightCount; vb = b.flightCount }
          else continue
          if (va === vb) continue
          var cmp = typeof va === 'string' ? (va < vb ? -1 : 1) : va - vb
          return o.asc ? cmp : -cmp
        }
        return 0
      })
    }
    return list
  }

  // ---------- 订舱申请：可用航班查询 ----------
  function codeSum(s) {
    var n = 0
    for (var i = 0; i < s.length; i++) n += s.charCodeAt(i)
    return n
  }
  var FLIGHT_TEMPLATES = Object.keys(OD_FLIGHTS).map(function (key) {
    var f = OD_FLIGHTS[key]
    return { carrierCode: f.airline, flightNo: f.flightNo, depAirportCode: f.dep, arrAirportCode: f.arr, actype: f.aircraft, depTime: f.depTime, arrTime: f.arrTime, arrDayOffset: f.arrDayOffset }
  })
  function buildDailyFlights(criteria) {
    criteria = criteria || {}
    var dep = String(criteria.depAirportCode || '').toUpperCase()
    var arr = String(criteria.arrAirportCode || '').toUpperCase()
    var carrier = String(criteria.carrierCode || '').toUpperCase()
    var flightNo = String(criteria.flightNo || '').toUpperCase()
    var carrierFlightNos = Array.isArray(criteria.carrierFlightNos) ? criteria.carrierFlightNos.map(function (x) { return String(x).toUpperCase() }) : []
    var date = criteria.flightDate || daysFromNow(1)
    var pool = FLIGHT_TEMPLATES.filter(function (f) {
      if (dep && f.depAirportCode !== dep) return false
      if (arr && f.arrAirportCode !== arr) return false
      return true
    })
    if (!pool.length) {
      if (!dep || !arr) return []
      pool = [
        { carrierCode: 'MU', flightNo: String(8000 + (codeSum(dep + arr) % 900)), depAirportCode: dep, arrAirportCode: arr, actype: 'B777F', depTime: '10:20', arrTime: '15:40', arrDayOffset: 0 },
        { carrierCode: 'MU', flightNo: String(8100 + (codeSum(arr + dep) % 900)), depAirportCode: dep, arrAirportCode: arr, actype: 'A350-900', depTime: '21:30', arrTime: '03:05', arrDayOffset: 1 }
      ]
    }
    var list = pool.filter(function (f) {
      if (carrier && f.carrierCode !== carrier) return false
      if (flightNo && String(f.flightNo).indexOf(flightNo) < 0) return false
      return true
    })
    if (carrierFlightNos.length) {
      var scoped = list.filter(function (f) { return carrierFlightNos.indexOf(String(f.carrierCode + f.flightNo).toUpperCase()) >= 0 })
      if (scoped.length) list = scoped
    }
    return list.map(function (f, i) {
      return {
        fdsId: 'FDS' + date.replace(/-/g, '') + String(i + 1),
        carrierCode: f.carrierCode,
        flightNo: f.flightNo,
        flightDate: date,
        depAirportCode: f.depAirportCode,
        arrAirportCode: f.arrAirportCode,
        actype: f.actype,
        planDepTimeLc: date + ' ' + f.depTime,
        planArrTimeLc: addDays(date, f.arrDayOffset) + ' ' + f.arrTime,
        planDepTime: f.depTime,
        planArrTime: f.arrTime,
        saleRegionId: 'SR01',
        saleRegionName: '亚太区'
      }
    })
  }

  function handleRequest(ctx) {
    var method = ctx.method
    var path = ctx.path
    var params = {}
    var k
    for (k in ctx.query) params[k] = ctx.query[k]
    for (k in ctx.body) params[k] = ctx.body[k]
    if (typeof params.criteria === 'string') {
      try {
        params.criteria = JSON.parse(params.criteria)
      } catch (e) {
        params.criteria = {}
      }
    }
    var criteria = (params.criteria && typeof params.criteria === 'object' ? params.criteria : {}) || {}
    // 部分页面（如订舱列表）把筛选条件平铺在请求体顶层而非 criteria 下
    if (params.size !== undefined || params.current !== undefined) {
      ;['awbPrefix', 'awbNo', 'flightNo', 'carrierCode', 'status', 'origin', 'dest', 'resId', 'flightDateBegin', 'flightDateEnd'].forEach(function (key) {
        if (params[key] !== undefined && params[key] !== '' && criteria[key] === undefined) criteria[key] = params[key]
      })
    }
    var m

    // ---------- 认证 / 验证码 ----------
    if (/^\/csp-auth\/oauth2\/token$/.test(path)) {
      return {
        body: {
          access_token: 'mock-access-token-' + Date.now().toString(36),
          refresh_token: 'mock-refresh-token-' + Date.now().toString(36),
          token_type: 'bearer',
          expires_in: 7199,
          scope: 'server'
        }
      }
    }
    if (/^\/csp-auth\/ajcaptcha\/code$/.test(path)) {
      return {
        body: ok({
          repCode: '0000',
          repMsg: 'success',
          repData: {
            originalImageBase64: CAPTCHA_BG,
            jigsawImageBase64: CAPTCHA_BLOCK,
            token: 'mock-captcha-' + Date.now().toString(36),
            secretKey: ''
          }
        })
      }
    }
    if (/^\/csp-auth\/ajcaptcha\/check$/.test(path)) {
      return { body: ok({ repCode: '0000', repMsg: 'success', repData: null }) }
    }
    if (/^\/csp\/userinfo$/.test(path)) {
      return { body: ok(clone(USER_INFO)) }
    }
    if (/^\/csp\/getAllMenus$/.test(path)) {
      return { body: ok(clone(MENUS)) }
    }

    // ---------- 门户统计 / 口岸 / 公告 ----------
    if (/^\/csp\/portal\/port\/list$/.test(path)) return { body: ok(clone(PORTS)) }
    if (/^\/csp\/portal\/statistics\/resource-count$/.test(path)) {
      return { body: ok({ counts: { booking: 36, shipment: 58, cargoTrack: 24, auction: 6, billing: 12, service: 4, product: 18, report: 0 } }) }
    }
    if (/^\/csp\/portal\/cost\/summary$/.test(path)) {
      return { body: ok({ currency: 'CNY', creditLimit: 5000000, used: 1286400, available: 3713600, usageRate: 25.7, pendingAmount: 86400 }) }
    }
    if (/^\/csp\/portal\/announcement\/list$/.test(path)) {
      return {
        body: ok([
          { id: 'A2026121001', tag: '活动', title: '浦东至法兰克福航线冬季加班运价优惠活动', publishDate: daysFromNow(-4) },
          { id: 'A2026120801', tag: '航线', title: '关于 2026/27 年冬春航季部分航线调整的通知', publishDate: daysFromNow(-7) },
          { id: 'A2026120501', tag: '公告', title: '元旦假期值班安排及业务办理时间提示', publishDate: daysFromNow(-10) }
        ])
      }
    }
    if (/^\/csp\/portal\/statistics\/kpi$/.test(path)) return { body: ok([]) }
    if (/^\/csp\/portal\/statistics\/brief$/.test(path)) return { body: ok([]) }
    if (/^\/csp\/portal\/statistics\/trend$/.test(path)) return { body: ok({ axis: [], series: [] }) }
    if (/^\/csp\/portal\/statistics\/cargo-type$/.test(path)) return { body: ok([]) }

    // ---------- 舱位竞拍 ----------
    if (/^\/csp\/portal\/auction\/live$/.test(path)) return { body: ok(clone(AUCTION_LIVE)) }
    if (/^\/csp\/portal\/auction\/hall$/.test(path)) {
      var list = HALL.filter(function (it) {
        if (criteria.portCode && it.portCode !== criteria.portCode) return false
        if (criteria.status && it.status !== criteria.status) return false
        if (criteria.flightDateBegin && it.flightDate < criteria.flightDateBegin) return false
        if (criteria.flightDateEnd && it.flightDate > criteria.flightDateEnd) return false
        return true
      })
      return { body: ok(paginate(list, params.current, params.size || 10)) }
    }
    if (/^\/csp\/portal\/auction\/my-bids$/.test(path)) return { body: ok(clone(MY_BIDS)) }
    if (/^\/csp\/portal\/auction\/deals$/.test(path)) return { body: ok(clone(DEALS)) }
    if (/^\/csp\/portal\/auction\/bid$/.test(path)) {
      var target = null
      for (var hi = 0; hi < HALL.length; hi++) {
        if (HALL[hi].auctionId === params.auctionId) {
          target = HALL[hi]
          break
        }
      }
      if (!target) return { body: { code: '404', message: '竞拍场次不存在或已结束', data: null } }
      if (target.status !== 'LIVE') return { body: { code: '500', message: '当前场次不在竞价时间内', data: null } }
      var price = Number(params.bidPrice)
      if (!isFinite(price) || price < target.currentPrice + target.minIncrement) {
        return { body: { code: '500', message: '出价金额不得低于当前价 + 最小加价幅度', data: null } }
      }
      target.currentPrice = price
      target.bidCount = (target.bidCount || 0) + 1
      return { body: ok(null, '出价成功') }
    }

    // ---------- 客户评级 ----------
    if (/^\/csp\/data\/customer\/rating\/market\/query$/.test(path)) {
      return { body: { code: 200, msg: 'success', ratingResultData: [{ ratingScore: 100, ratingLevel: 'A', ratingMonth: fmtDate(new Date()).slice(0, 7) }] } }
    }

    // ---------- 站内通知 ----------
    if (/^\/csp\/system\/notification\/page$/.test(path)) {
      return { body: ok(paginate(clone(NOTIFICATIONS), params.current, params.size || 10)) }
    }
    if (/^\/csp\/system\/notification\/listAll$/.test(path)) return { body: ok(clone(NOTIFICATIONS)) }
    if (/^\/csp\/system\/notification\/read\/[^/]+$/.test(path)) {
      var rid = path.split('/').pop()
      NOTIFICATIONS.forEach(function (n) {
        if (n.id === rid || n.notificationId === rid) n.readFlag = 'Y'
      })
      return { body: ok(null) }
    }
    if (/^\/csp\/system\/notification\/readAll$/.test(path)) {
      NOTIFICATIONS.forEach(function (n) {
        n.readFlag = 'Y'
      })
      return { body: ok(null) }
    }

    // ---------- 公告（弹窗 / 我的企业 / 平台公告） ----------
    if (/^\/csp\/system\/noticeUser\/page$/.test(path)) {
      return { body: ok(paginate(clone(CORP_NOTICES).map(function (n) { n.noticeId = n.noticeId; n.read = n.readFlag; return n }), params.current, params.size || 20)) }
    }
    if (/^\/csp\/system\/noticeUser\/popup$/.test(path)) return { body: ok(clone(CORP_NOTICES)) }
    if (/^\/csp\/system\/noticeUser\/detail$/.test(path)) {
      var nid = params.noticeId
      var found = null
      CORP_NOTICES.forEach(function (n) { if (n.noticeId === nid || n.noticeId === 'mock-notice-1') found = n })
      return { body: ok(found || clone(CORP_NOTICES[0])) }
    }
    if (/^\/csp\/system\/noticeUser\/read$/.test(path)) return { body: ok(null) }
    if (/^\/csp\/corp\/noticeManage\/page$/.test(path)) {
      return { body: ok(paginate(clone(CORP_NOTICES), params.current, params.size || 10)) }
    }
    if (/^\/csp\/system\/noticeManage\/page$/.test(path)) {
      return { body: ok(paginate(clone(CORP_NOTICES), params.current, params.size || 10)) }
    }

    // ---------- 字典 ----------
    if ((m = /^\/csp\/base\/dictionary\/item\/list\/([^/]+)$/.exec(path))) {
      var dictCode = decodeURIComponent(m[1])
      return { body: ok(clone(DICTS[dictCode] || [])) }
    }

    // ---------- 订舱（订舱管理 / 运单监控 / 货物跟踪共用） ----------
    if (/^\/csp\/res\/booking\/page$/.test(path)) {
      var filtered = filterBookings(criteria)
      var pg = paginate(filtered, params.current, params.size || 20)
      return { body: ok(pg) }
    }
    if (/^\/csp\/res\/booking\/awb\/page$/.test(path)) {
      var awbCriteria = {
        awbPrefix: criteria.awbPrefix || params.awbPrefix,
        awbNo: criteria.awbNo || params.awbNo
      }
      var awbList = BOOKINGS.filter(function (bk) {
        if (awbCriteria.awbPrefix && String(bk.base.awbPrefix) !== String(awbCriteria.awbPrefix)) return false
        if (awbCriteria.awbNo && String(bk.base.awbNo).indexOf(String(awbCriteria.awbNo)) < 0) return false
        return true
      }).map(function (bk) {
        return { awbPrefix: bk.base.awbPrefix, awbNo: bk.base.awbNo, resId: bk.base.resId }
      })
      return { body: { code: 200, message: 'ok', data: paginate(awbList, params.current, params.size || 10) } }
    }
    if ((m = /^\/csp\/res\/booking\/detail\/([^/]+)$/.exec(path))) {
      var key = decodeURIComponent(m[1])
      var bk = key === 'awb' ? findBookingByAwb(params.awbPrefix, params.awbNo) : findBookingById(key)
      if (bk && bk.base && bk.base.productCode && !bk.base.productCodeName) {
        for (var pi = 0; pi < PRODUCTS.length; pi++) {
          if (String(PRODUCTS[pi].productCode) === String(bk.base.productCode)) {
            bk.base.productCodeName = PRODUCTS[pi].productName || ''
            break
          }
        }
      }
      return { body: { code: 200, message: 'ok', data: bk ? clone(bk) : null } }
    }
    if (/^\/csp\/res\/booking\/delete\/[^/]+$/.test(path)) {
      var delId = path.split('/').pop()
      for (var di = 0; di < BOOKINGS.length; di++) {
        if (String(BOOKINGS[di].base.resId) === String(delId)) {
          BOOKINGS.splice(di, 1)
          break
        }
      }
      return { body: ok(null, '删除成功') }
    }
    if (/^\/csp\/res\/booking\/save$/.test(path)) {
      return { body: { code: 200, message: '保存成功', data: saveBookingFromPayload(params) } }
    }
    if (/^\/csp\/res\/booking\/update$/.test(path)) {
      return { body: ok(true, '保存成功') }
    }
    if (/^\/csp\/res\/booking\/change\/submit$/.test(path)) {
      var cType = params.changeType || 'OTHER'
      var cInfo = params.changeInfo
      if (typeof cInfo === 'string') {
        try { cInfo = JSON.parse(cInfo) } catch (e) { cInfo = {} }
      }
      cInfo = cInfo || {}
      var cSeg = null
      var cBk = null
      BOOKINGS.forEach(function (bkItem) {
        (bkItem.segments || []).forEach(function (sg) {
          if (!cSeg && params.segmentId && String(sg.segmentId) === String(params.segmentId)) { cSeg = sg; cBk = bkItem }
        })
      })
      if (!cBk) cBk = BOOKINGS[0]
      var snapFlightNo = String(cInfo.flightNo || cInfo.newFlightNo || (cSeg ? cSeg.flightNo : '') || '')
      var snapCarrier = cInfo.carrierCode || (cSeg ? cSeg.carrierCode : '') || ''
      var snapDate = cInfo.flightDate || (cSeg ? cSeg.flightDate : '') || daysFromNow(1)
      var oldFullNo = cSeg ? (cSeg.carrierCode + cSeg.flightNo) : ''
      var detailRows
      if (cType === 'FLIGHT_UU') {
        detailRows = [{ changeField: '航班号', oldValue: oldFullNo + '（' + snapDate + '）', changeValue: oldFullNo + '（航班 UU 变更）' }]
      } else if (cType === 'FLIGHT_TRANSFER') {
        detailRows = [
          { changeField: '航班号', oldValue: oldFullNo, changeValue: (cInfo.carrierCode || '') + (cInfo.flightNo || '') },
          { changeField: '航班日期', oldValue: cSeg ? cSeg.flightDate : '', changeValue: cInfo.flightDate || snapDate }
        ]
      } else if (cType === 'FLIGHT_EDIT') {
        var edb = (cInfo.approve && cInfo.approve.base) || {}
        detailRows = [{ changeField: '航班修改', oldValue: oldFullNo + ' / 重量 ' + (cSeg ? cSeg.reqWeight : '') + 'kg', changeValue: '重量 ' + (edb.weight != null ? edb.weight : (cSeg ? cSeg.reqWeight : '')) + 'kg、件数 ' + (edb.pieces != null ? edb.pieces : '') + '、体积 ' + (edb.volume != null ? edb.volume : '') }]
      } else {
        detailRows = [{ changeField: '变更类型', oldValue: oldFullNo, changeValue: cType }]
      }
      var changeRec = {
        changeId: nextChangeId(),
        resId: cBk ? cBk.base.resId : (params.resId || ''),
        awbPrefix: cBk ? cBk.base.awbPrefix : digitsOf(params.awbPrefix),
        awbNo: cBk ? cBk.base.awbNo : digitsOf(params.awbNo),
        origin: cBk ? cBk.base.origin : '',
        dest: cBk ? cBk.base.dest : '',
        depAirportCode: cSeg ? cSeg.depAirportCode : (cBk ? cBk.base.origin : ''),
        arrAirportCode: cSeg ? cSeg.arrAirportCode : (cBk ? cBk.base.dest : ''),
        carrierCode: snapCarrier,
        flightNo: snapFlightNo,
        flightDate: snapDate,
        changeType: cType,
        changeReason: params.changeReason || '',
        changeReply: '',
        changeSource: params.changeSource || 'CSP',
        status: 'APPROVING',
        executeSuccess: null,
        executeRemark: '',
        createTime: fmtDateTime(new Date()),
        changeRequestSnapshot: JSON.stringify({ carrierCode: snapCarrier, flightNo: snapFlightNo, flightDate: snapDate }),
        changeDetails: detailRows
      }
      BOOKING_CHANGES.unshift(changeRec)
      return { body: { code: 200, message: '提交成功', data: true } }
    }
    // ---------- 订舱申请 / OD 订舱 支撑接口 ----------
    if (/^\/csp\/data\/awb\/agentTicket\/check\/[^/]+\/[^/]+$/.test(path)) {
      return { body: { code: '200', message: 'ok', data: true } }
    }
    if (/^\/csp\/res\/booking\/rate\/matchAndCalculate$/.test(path)) {
      return { body: { code: 200, message: 'ok', data: buildRateRow(params.base || {}, params.segments || []) } }
    }
    if (/^\/csp\/data\/config\/actypeuld\/one\/actype$/.test(path)) {
      return { body: { code: 200, message: 'ok', data: { uldType: ['PMC', 'PAG', 'PLA', 'AKE', 'AKH'], blnUldType: ['PMC', 'PAG', 'PLA'] } } }
    }
    if (/^\/csp\/data\/availability\/pageDailyFlight$/.test(path)) {
      return { body: { code: 200, message: 'ok', data: paginate(buildDailyFlights(criteria), params.current, params.size || 10) } }
    }
    if (/^\/csp\/data\/availability\/(getSalesPolicyCodes|getExternalSalesPolicyCodes)$/.test(path)) {
      return { body: { code: 200, message: 'ok', data: clone(SALES_POLICY_CODES) } }
    }
    if (/^\/csp\/res\/booking\/approve\/getFlights$/.test(path)) {
      var gf = clone(FLIGHTS || [])
      var gc = criteria || {}
      if (gc.carrierCode) gf = gf.filter(function (f) { return String(f.carrierCode).toUpperCase() === String(gc.carrierCode).toUpperCase() })
      if (gc.flightNo) gf = gf.filter(function (f) { return String(f.flightNo).indexOf(String(gc.flightNo)) >= 0 || String(f.carrierCode + f.flightNo).toUpperCase().indexOf(String(gc.flightNo).toUpperCase()) >= 0 })
      if (gc.depAirportCode) gf = gf.filter(function (f) { return String(f.depAirportCode).toUpperCase() === String(gc.depAirportCode).toUpperCase() })
      if (gc.arrAirportCode) gf = gf.filter(function (f) { return String(f.arrAirportCode).toUpperCase() === String(gc.arrAirportCode).toUpperCase() })
      var gfBegin = gc.flightDateBegin || gc.flightDate || ''
      var gfEnd = gc.flightDateEnd || gc.flightDate || ''
      if (gfBegin) gf = gf.filter(function (f) { return f.flightDate >= gfBegin })
      if (gfEnd) gf = gf.filter(function (f) { return f.flightDate <= gfEnd })
      if (!gf.length && (gc.depAirportCode || gc.arrAirportCode)) {
        var fsDate = gc.flightDate || gc.flightDateBegin || daysFromNow(1)
        var fsDep = String(gc.depAirportCode || 'PVG').toUpperCase()
        var fsArr = String(gc.arrAirportCode || 'FRA').toUpperCase()
        gf = [
          { carrierCode: 'MU', flightNo: String(8000 + (codeSum(fsDep + fsArr) % 900)), flightDate: fsDate, depAirportCode: fsDep, arrAirportCode: fsArr, actype: 'B777F', planDepTime: '10:20', planArrTime: '15:40' },
          { carrierCode: 'MU', flightNo: String(8100 + (codeSum(fsArr + fsDep) % 900)), flightDate: fsDate, depAirportCode: fsDep, arrAirportCode: fsArr, actype: 'A350-900', planDepTime: '21:30', planArrTime: '03:05' }
        ]
      }
      var gfRows = gf.map(function (f, i) {
        var fdate = f.flightDate || gc.flightDate || daysFromNow(1)
        var pdt = f.planDepTime && String(f.planDepTime).length > 5 ? f.planDepTime : fdate + ' ' + (f.planDepTime || '10:00')
        var adt = f.planArrTime && String(f.planArrTime).length > 5 ? f.planArrTime : fdate + ' ' + (f.planArrTime || '15:00')
        return {
          fdsId: 'FDS' + String(i + 1) + fdate.replace(/-/g, ''),
          carrierCode: f.carrierCode,
          flightNo: String(f.flightNo),
          flightDate: fdate,
          depAirportCode: f.depAirportCode,
          arrAirportCode: f.arrAirportCode,
          actype: f.actype || f.actypeCode || '',
          planDepTime: pdt,
          planArrTime: adt,
          planDepTimeLc: pdt,
          planArrTimeLc: adt,
          saleRegionId: 'SR01',
          saleRegionName: '亚太区'
        }
      })
      return { body: { code: 200, message: 'ok', data: paginate(gfRows, params.current, params.size || 10) } }
    }
    if (/^\/csp\/res\/booking\/change\/page$/.test(path)) {
      return { body: ok(paginate(filterBookingChanges(criteria), params.current, params.size || 20)) }
    }
    if ((m = /^\/csp\/res\/booking\/change\/detail\/([^/]+)$/.exec(path))) {
      var cid = decodeURIComponent(m[1])
      var cRow = null
      BOOKING_CHANGES.forEach(function (it) { if (String(it.changeId) === String(cid)) cRow = it })
      return { body: ok(clone(cRow || BOOKING_CHANGES[0])) }
    }
    if (/^\/csp\/res\/booking\/allocate\/prepare$/.test(path)) {
      var prepId = params.resId || params.parentResId || params.bookingResId || ''
      var pBk = findBookingById(prepId) || BOOKINGS[0]
      lastAllocateParent = pBk.base.resId
      var prepState = buildAllocateState(pBk, [])
      prepState.bookingDTO.confirmed = true
      return { body: { code: 200, message: 'ok', data: prepState } }
    }
    if (/^\/csp\/res\/booking\/allocate\/batch$/.test(path)) {
      var parentCandidate = params.parentResId
      if (Array.isArray(params.allocates) && params.allocates.length && params.allocates[0].parentResId) parentCandidate = params.allocates[0].parentResId
      var pBk2 = findBookingById(parentCandidate) || findBookingById(lastAllocateParent) || BOOKINGS[0]
      lastAllocateParent = pBk2.base.resId
      var allocInput = Array.isArray(params.allocates) ? params.allocates : []
      var stateA = buildAllocateState(pBk2, allocInput)
      stateA.subBookings.forEach(function (sub) {
        if (!findBookingById(sub.base.resId)) {
          var subFee = buildRateRow(sub.base, sub.segments).fee
          BOOKINGS.unshift(clone({
            base: sub.base,
            segments: sub.segments,
            awbCalculateResultVO: { fee: subFee, currency: 'CNY', saleFee: Math.round(subFee * 0.86), otherFee: subFee - Math.round(subFee * 0.86), totalFee: subFee },
            warehouse: pBk2.warehouse || { atcTime: '', deliveryAddr: '浦东机场西货运区 2 号货站', tdaTime: '', destAddr: (sub.base.dest || '') + ' 机场货站' }
          }))
        }
      })
      return { body: { code: 200, message: 'ok', data: stateA } }
    }
    // ---------- OD 订舱 ----------
    if (/^\/csp\/res\/booking\/od\/page$/.test(path)) {
      var odOrders = params.orders
      if (typeof odOrders === 'string') {
        try { odOrders = JSON.parse(odOrders) } catch (e) { odOrders = [] }
      }
      if (!odOrders && criteria && criteria.orders) odOrders = criteria.orders
      var odRows = odSearchRoutes(criteria, odOrders)
      return { body: { code: 200, message: 'ok', data: paginate(odRows, params.current, params.size || 10) } }
    }
    // ---------- 订舱附件 / 货物品码 / 特殊货物代码 / 机场国内国际判断 ----------
    if (/^\/csp\/spc\/file\/list$/.test(path)) {
      return { body: ok(clone(fileStore(params.recId))) }
    }
    if ((m = /^\/csp\/spc\/file\/download\/([^/]+)$/.exec(path))) {
      return { rawText: '%PDF-1.4 mock attachment ' + decodeURIComponent(m[1]), blobType: 'application/pdf', delay: 40 }
    }
    if (/^\/csp\/spc\/file\/upload$/.test(path)) {
      var upType = params.recSubType || params.attachmentType || 'OTHER'
      var upFile = {
        ecmFileId: nextEcmId(),
        viewFileName: params.viewFileName || ('附件-' + upType + '-' + String(Date.now()).slice(-5) + '.pdf'),
        sourceFileName: params.sourceFileName || params.viewFileName || '附件.pdf',
        fileSize: numOr(params.fileSize, 2048),
        attachmentType: upType,
        recSubType: params.recSubType || '',
        recType: params.recType || 'BOOKING',
        createTime: fmtDateTime(new Date())
      }
      if (params.recId) fileStore(params.recId).push(upFile)
      return { body: ok(clone(upFile)) }
    }
    if (/^\/csp\/spc\/file\/upload\/ecm$/.test(path)) {
      return { body: ok({ ecmFileId: nextEcmId(), viewFileName: params.viewFileName || ('附件-' + String(Date.now()).slice(-5) + '.pdf'), fileSize: numOr(params.fileSize, 2048) }) }
    }
    if ((m = /^\/csp\/spc\/file\/delete\/([^/]+)$/.exec(path))) {
      var delFid = decodeURIComponent(m[1])
      Object.keys(BOOKING_FILES).forEach(function (key) {
        BOOKING_FILES[key] = BOOKING_FILES[key].filter(function (f) { return String(f.ecmFileId) !== String(delFid) })
      })
      return { body: ok({ code: 200 }) }
    }
    if (/^\/csp\/base\/commodity\/listAll$/.test(path)) {
      return { body: ok(clone(COMMODITIES)) }
    }
    if (/^\/csp\/base\/splcode\/list\/all$/.test(path)) {
      return { body: ok(clone(SPLCODES)) }
    }
    if (/^\/csp\/base\/airport\/getDI$/.test(path)) {
      var diCodes = Array.isArray(ctx.body) ? ctx.body : (Array.isArray(params.codes) ? params.codes : (Array.isArray(params.airportCodes) ? params.airportCodes : []))
      var INTL_LIST = ['PVG', 'SHA', 'HGH', 'CAN', 'SZX', 'PEK', 'PKX', 'CTU', 'CKG', 'AMS', 'FRA', 'CDG', 'LHR', 'LAX', 'ORD', 'JFK', 'HKG', 'NRT', 'HND', 'ICN', 'BKK', 'SIN', 'DXB', 'MUC', 'MAD']
      var isIntl = diCodes.some(function (c) { return INTL_LIST.indexOf(String(c).toUpperCase()) >= 0 })
      return { body: { code: 200, message: 'ok', data: isIntl ? 'I' : 'D' } }
    }

    // ---------- 货物跟踪状态 ----------
    if (/^\/csp\/data\/awb\/mawb\/batch$/.test(path)) {
      var awbNos = String(params.awbNos || '').split(',')
      var result = []
      awbNos.forEach(function (rawNo) {
        var no = String(rawNo || '').replace(/[^0-9]/g, '')
        if (!no) return
        var prefix = no.length > 8 ? no.slice(0, 3) : ''
        var num = no.length > 8 ? no.slice(3) : no
        var hit = findBookingByAwb(prefix, num) || findBookingByAwb('', num) || BOOKINGS[0]
        var info = buildCargoInfo(hit)
        info.mawbOuterDTO.mawbNo = (prefix || hit.base.awbPrefix) + '-' + num
        result.push(info)
      })
      if (!result.length) result.push(buildCargoInfo(BOOKINGS[0]))
      return { body: ok(result) }
    }
    if (/^\/csp\/data\/awb\/mawb\/detail$/.test(path)) {
      var awbNoRaw = String(params.awbNo || params.awbPrefix || '').replace(/[^0-9]/g, '')
      var hitAwb = findBookingByAwb('', awbNoRaw.slice(-8)) || BOOKINGS[0]
      return { body: ok(buildCargoInfo(hitAwb)) }
    }

    // ---------- 我的企业：员工 / 角色 / 其他系统账号 / 应用 ----------
    if (/^\/csp\/system\/userAdmin\/page$/.test(path)) {
      return { body: ok(paginate(clone(CORP_USERS), params.current, params.size || 10)) }
    }
    if (/^\/csp\/system\/userAdmin\/listAll$/.test(path)) return { body: ok(clone(CORP_USERS)) }
    if (/^\/csp\/system\/userAdmin\/(enable|disable)\b/.test(path)) return { body: ok(true) }
    if (/^\/csp\/system\/role\/page$/.test(path)) {
      return { body: ok(paginate(clone(CORP_ROLES), params.current, params.size || 10)) }
    }
    if (/^\/csp\/system\/role\/users\/page$/.test(path)) {
      return { body: ok(paginate(clone(CORP_USERS), params.current, params.size || 10)) }
    }
    if (/^\/csp\/system\/role\/detail$/.test(path)) {
      var roleHit = CORP_ROLES[0]
      CORP_ROLES.forEach(function (r) { if (String(r.roleId) === String(params.roleId)) roleHit = r })
      return { body: ok(clone(roleHit)) }
    }
    if (/^\/csp\/system\/role\/getMenu$/.test(path)) return { body: ok(clone(MENUS)) }
    if (/^\/csp\/corp\/otherAccount\/page$/.test(path)) {
      return { body: ok(paginate(clone(OTHER_ACCOUNTS), params.current, params.size || 10)) }
    }
    if (/^\/csp\/corpAdmin\/corpApp\/list$/.test(path)) return { body: ok(clone(CORP_APPS)) }
    if (/^\/csp\/corpAdmin\/corpApp\/(add|update)$/.test(path)) return { body: ok(true, '保存成功') }
    if (/^\/csp\/corpAdmin\/corpApp\/delete/.test(path)) return { body: ok(true, '删除成功') }

    // ---------- 航班动态 / 产品 / 对账 / 理赔 / 运价 ----------
    if (/^\/csp\/data\/flt\/dynamic\/pageDynamicLegs$/.test(path)) {
      var fl = clone(FLIGHTS)
      if (criteria.carrierCode) fl = fl.filter(function (f) { return String(f.carrierCode).toUpperCase() === String(criteria.carrierCode).toUpperCase() })
      if (criteria.flightNo) fl = fl.filter(function (f) { return String(f.flightNo).indexOf(String(criteria.flightNo)) >= 0 || String(f.carrierCode + f.flightNo).toUpperCase().indexOf(String(criteria.flightNo).toUpperCase()) >= 0 })
      if (criteria.depAirportCode) fl = fl.filter(function (f) { return f.depAirportCode === criteria.depAirportCode })
      if (criteria.arrAirportCode) fl = fl.filter(function (f) { return f.arrAirportCode === criteria.arrAirportCode })
      var fBegin = criteria.flightDateStart || criteria.flightDateBegin || criteria.beginDate || criteria.startDate || ''
      var fEnd = criteria.flightDateEnd || criteria.endDate || ''
      if (!fBegin && !fEnd && Array.isArray(criteria.flightDateRange) && criteria.flightDateRange.length === 2) {
        fBegin = criteria.flightDateRange[0]; fEnd = criteria.flightDateRange[1]
      }
      if (fBegin) fl = fl.filter(function (f) { return f.flightDate >= fBegin })
      if (fEnd) fl = fl.filter(function (f) { return f.flightDate <= fEnd })
      return { body: ok(paginate(fl, params.current, params.size || 20)) }
    }
    if (/^\/csp\/data\/product\/categoryTree\/level4$/.test(path)) return { body: ok(clone(PRODUCT_CATS)) }
    if (/^\/csp\/data\/product\/list$/.test(path)) return { body: ok(clone(productListForQuery(params))) }
    if (/^\/csp\/data\/product\/onlineProduct\/page$/.test(path)) {
      var pl = clone(PRODUCTS)
      if (criteria.productSubClassCode) pl = pl.filter(function (p) { return p.productSubClassCode === criteria.productSubClassCode })
      if (criteria.productCode) pl = pl.filter(function (p) { return String(p.productCode).toUpperCase().indexOf(String(criteria.productCode).toUpperCase()) >= 0 })
      if (criteria.productName) pl = pl.filter(function (p) { return String(p.productName).indexOf(String(criteria.productName)) >= 0 })
      return { body: ok(paginate(pl, params.current, params.size || 10)) }
    }
    if (/^\/csp\/data\/file\/download$/.test(path)) {
      var fid = (params.fileIds && params.fileIds[0]) || params.fileId || 'cover-1'
      // 订舱产品卡片请求不传 fileName（竖版海报封面），线上产品表格传 fileName（横版 logo 图）
      return { rawText: productCoverSvg(fid, params.fileName ? 'landscape' : 'poster'), blobType: 'image/svg+xml', delay: 40 }
    }
    if (/^\/csp\/data\/product\/data\/file\/download$/.test(path) || /^\/csp\/data\/product\/file\/download$/.test(path)) {
      var fid2 = (params.fileIds && params.fileIds[0]) || params.fileId || 'cover-1'
      return { rawText: productCoverSvg(fid2), blobType: 'image/svg+xml', delay: 40 }
    }
    if (/^\/csp\/data\/rate\/awb\/bln\/page$/.test(path)) {
      var bl = clone(BILL_ROWS)
      if (criteria.awbPrefix) bl = bl.filter(function (b) { return b.awbPrefix === criteria.awbPrefix })
      if (criteria.awbNo) bl = bl.filter(function (b) { return String(b.awbNo).indexOf(String(criteria.awbNo)) >= 0 })
      if (criteria.awbOriAirport) bl = bl.filter(function (b) { return b.oriAirport === criteria.awbOriAirport })
      if (criteria.awbDesAirport) bl = bl.filter(function (b) { return b.desAirport === criteria.awbDesAirport })
      if (criteria.blnFlightNo) bl = bl.filter(function (b) { return String(b.blnFlightNo).toUpperCase().indexOf(String(criteria.blnFlightNo).toUpperCase()) >= 0 })
      var bBegin = criteria.flightDateStart || criteria.blnDateStart || ''
      var bEnd = criteria.flightDateEnd || criteria.blnDateEnd || ''
      if (bBegin) bl = bl.filter(function (b) { return b.blnFlightDate >= bBegin })
      if (bEnd) bl = bl.filter(function (b) { return b.blnFlightDate <= bEnd })
      return { body: ok(paginate(bl, params.current, params.size || 10)) }
    }
    if (/^\/csp\/data\/rate\/awb\/bln\/fee\/list$/.test(path)) return { body: ok([]) }
    if (/^\/csp\/claim\/apply\/page$/.test(path)) {
      var cl = clone(CLAIM_ROWS)
      if (criteria.awbPrefix) cl = cl.filter(function (c) { return c.awbPrefix === criteria.awbPrefix })
      if (criteria.awbNo) cl = cl.filter(function (c) { return String(c.awbNo).indexOf(String(criteria.awbNo)) >= 0 })
      if (criteria.claimType) cl = cl.filter(function (c) { return c.claimType === String(criteria.claimType) })
      if (criteria.claimStatus) cl = cl.filter(function (c) { return c.claimStatus === String(criteria.claimStatus) })
      var clPre = criteria.preClaimStatusList
      var clFormal = criteria.claimStatusList
      if (clPre && clPre.length) cl = cl.filter(function (c) { return c.claimType !== '1' || clPre.indexOf(c.claimStatus) >= 0 })
      if (clFormal && clFormal.length) cl = cl.filter(function (c) { return c.claimType !== '2' || clFormal.indexOf(c.claimStatus) >= 0 })
      if (criteria.submitBeginTime) cl = cl.filter(function (c) { return c.submitTime >= criteria.submitBeginTime })
      if (criteria.submitEndTime) cl = cl.filter(function (c) { return c.submitTime <= criteria.submitEndTime + ' 23:59:59' })
      if (criteria.flightNoFirst) cl = cl.filter(function (c) { return String(c.flightNoFirst).toUpperCase().indexOf(String(criteria.flightNoFirst).toUpperCase()) >= 0 })
      return { body: ok(paginate(cl, params.current, params.size || 10)) }
    }
    // ---------- 理赔详情 / 详情按钮权限 ----------
    if (/^\/csp\/claim\/apply\/detail\/permission\//.test(path)) {
      var permId = decodeURIComponent(path.split('/').pop())
      if (!findClaimRow(permId) && LAST_CLAIM_ID) permId = LAST_CLAIM_ID
      var permClaim = findClaimRow(permId) || CLAIM_ROWS[0]
      var permButtons = []
      var permFiles = []
      if (permClaim.claimType === '1') {
        permButtons = ['save', 'submit', 'to_formal', 'message', 'cancel_claim']
      } else if (permClaim.claimStatus === '3') {
        permButtons = ['message', 'evaluate']
      } else if (permClaim.claimStatus === '5') {
        permButtons = ['message', 'plan_approve', 'plan_reject', 'evaluate']
      } else if (permClaim.claimStatus === '9') {
        permButtons = ['message', 'evaluate']
        permFiles = ['open_responsible']
      } else if (permClaim.claimStatus === '4') {
        permButtons = ['message', 'evaluate']
      }
      return { body: ok({ buttons: permButtons, visibleFiles: permFiles }) }
    }
    if ((m = /^\/csp\/claim\/apply\/detail\/([^/]+)$/.exec(path))) {
      var detailId = decodeURIComponent(m[1])
      LAST_CLAIM_ID = detailId
      return { body: ok(buildClaimDetail(detailId)) }
    }
    // ---------- 理赔留言（消息） ----------
    if (/^\/csp\/claim\/message\/page$/.test(path)) {
      var ml = CLAIM_ROWS.map(function (row, idx) {
        var mr = buildClaimMessageRow(row)
        mr.claimId = idx + 1
        return mr
      })
      var mRs = criteria.replyStatusList
      if (mRs && !Array.isArray(mRs)) mRs = [mRs]
      if (mRs && mRs.length) ml = ml.filter(function (c) { return mRs.indexOf(c.replyStatus) >= 0 })
      if (criteria.claimType) ml = ml.filter(function (c) { return c.claimType === String(criteria.claimType) })
      if (criteria.awbPrefix) ml = ml.filter(function (c) { return c.awbPrefix === criteria.awbPrefix })
      if (criteria.awbNo) ml = ml.filter(function (c) { return String(c.awbNo).indexOf(String(criteria.awbNo)) >= 0 })
      if (criteria.origin) ml = ml.filter(function (c) { return String(c.origin).toUpperCase().indexOf(String(criteria.origin).toUpperCase()) >= 0 })
      if (criteria.destination) ml = ml.filter(function (c) { return String(c.destination).toUpperCase().indexOf(String(criteria.destination).toUpperCase()) >= 0 })
      var mfno = criteria.flightNo1 || criteria.flightNo
      if (mfno) ml = ml.filter(function (c) { return String(c.flightNoFirst).toUpperCase().indexOf(String(mfno).toUpperCase()) >= 0 })
      return { body: ok(paginate(ml, params.current, params.size || 20)) }
    }
    if ((m = /^\/csp\/claim\/message\/attachment\/([^/]+)$/.exec(path))) {
      var maKey = decodeURIComponent(m[1])
      var maRow = findClaimRow(maKey) || CLAIM_ROWS[Number(maKey) - 1] || CLAIM_ROWS[0]
      var maEx = CLAIM_EXTRAS[maRow.claimId] || {}
      var maFiles = (maEx.attachments || []).map(function (f) {
        return { id: String(f.id), type: f.type, fileName: f.fileName, ecmFileId: String(f.ecmFileId), status: f.status, reason: f.reason || '' }
      })
      return { body: ok(clone(maFiles)) }
    }
    if (/^\/csp\/claim\/message\/send$/.test(path)) {
      var msRow = findClaimRow(params.claimId) || CLAIM_ROWS[Number(params.claimId) - 1] || CLAIM_ROWS[0]
      if (!CLAIM_MESSAGES[msRow.claimId]) CLAIM_MESSAGES[msRow.claimId] = []
      CLAIM_MESSAGES[msRow.claimId].push({
        id: ++CLAIM_MSG_SEQ,
        content: String(params.content || '').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
        senderName: '当前用户',
        createTime: timeFromNow(0, ('0' + new Date().getHours()).slice(-2) + ':' + ('0' + new Date().getMinutes()).slice(-2)),
        unread: false
      })
      CLAIM_REPLY_STATUS[msRow.claimId] = '1'
      return { body: ok(true) }
    }
    if ((m = /^\/csp\/claim\/message\/([^/]+)$/.exec(path))) {
      var mdKey = decodeURIComponent(m[1])
      var mdRow = findClaimRow(mdKey) || CLAIM_ROWS[Number(mdKey) - 1] || CLAIM_ROWS[0]
      var mdDetail = buildClaimDetail(mdRow.claimId)
      var mdPl = mdDetail.paymentPlan || {}
      return { body: ok({
        customerType: '企业客户', customerName: '华云国际物流有限公司', agentCode: 'AGT20260118', claimer: mdDetail.claimer,
        claimType: mdDetail.claimType, claimStatus: mdDetail.claimStatus, replyStatus: mdDetail.replyStatus,
        awbNo: mdDetail.awbPrefix + mdDetail.awbNo, awbPrefix: mdDetail.awbPrefix,
        flightNoFirst: mdDetail.flightNoFirst, origin: mdDetail.origin, destination: mdDetail.destination, commodity: mdDetail.commodity,
        claimAmount: mdDetail.claimAmount, currency: mdDetail.currency,
        compensationAmount: mdPl.compensationAmount || 0, compensationCurrency: mdPl.compensationCurrency || mdDetail.currency,
        remark: mdPl.remark || '',
        settlementFile: { name: '赔付方案-' + mdDetail.claimNo + '.pdf', url: '' },
        files: [], messages: clone(CLAIM_MESSAGES[mdRow.claimId] || [])
      }) }
    }
    if (/^\/csp\/claim\/attachment\/download$/.test(path)) {
      var dlContent = 'mock attachment: ' + (Array.isArray(params.id) ? params.id.join(', ') : String(params.id || ''))
      return { rawText: dlContent, blobType: 'application/octet-stream', delay: 30 }
    }
    if (/^\/csp\/data\/rate\/list$/.test(path)) {
      var rc = {}
      for (k in params) rc[k] = params[k]
      for (k in criteria) rc[k] = criteria[k]
      var rl = clone(RATE_ROWS)
      if (rc.depAirportCode) rl = rl.filter(function (r) { return r.originCodeList.indexOf(rc.depAirportCode) >= 0 })
      if (Array.isArray(rc.originCodeList) && rc.originCodeList.length) rl = rl.filter(function (r) { return r.originCodeList.some(function (c) { return rc.originCodeList.indexOf(c) >= 0 }) })
      if (rc.arrAirportCode) rl = rl.filter(function (r) { return r.destCodeList.indexOf(rc.arrAirportCode) >= 0 })
      if (Array.isArray(rc.destCodeList) && rc.destCodeList.length) rl = rl.filter(function (r) { return r.destCodeList.some(function (c) { return rc.destCodeList.indexOf(c) >= 0 }) })
      if (rc.productCode) rl = rl.filter(function (r) { return r.productCodeList.join(',').indexOf(rc.productCode) >= 0 })
      if (rc.salesPolicyCode) rl = rl.filter(function (r) { return String(r.salesPolicyCode).toUpperCase().indexOf(String(rc.salesPolicyCode).toUpperCase()) >= 0 })
      if (rc.commodityCode) rl = rl.filter(function (r) { return r.commodityCodeList.indexOf(rc.commodityCode) >= 0 })
      if (Array.isArray(rc.commodityCodeList) && rc.commodityCodeList.length) rl = rl.filter(function (r) { return r.commodityCodeList.some(function (c) { return rc.commodityCodeList.indexOf(c) >= 0 }) })
      return { body: ok(rl) }
    }

    // ---------- 通用兜底：未单独建模的接口统一返回空分页 / 空列表，保证页面可正常渲染 ----------
    if (/\/(page|pageQuery)$/.test(path) || /\/page\//.test(path) || /List$/.test(path)) {
      // 返回空分页对象（多数列表页统一按 records/total 消费）
      if (/List$/.test(path)) return { body: ok([]) }
      return { body: ok(paginate([], params.current, params.size || 10)) }
    }
    if (/(save|update|delete|remove|submit|apply|cancel|enable|disable|read|reset|export|authorize|bind|unbind)(\/|$|\?)/i.test(path)) {
      return { body: ok(true) }
    }
    return { body: ok([]) }
  }

  // ============================== XHR 拦截 ==============================
  function defineOwn(obj, prop, value) {
    try {
      Object.defineProperty(obj, prop, {
        configurable: true,
        get: function () {
          return value
        },
        set: function () {}
      })
      return true
    } catch (e) {
      try {
        obj[prop] = value
        return true
      } catch (e2) {
        return false
      }
    }
  }

  function fireEvent(xhr, type) {
    var ev
    try {
      ev = new ProgressEvent(type)
    } catch (e) {
      try {
        ev = new Event(type)
      } catch (e2) {
        ev = null
      }
    }
    try {
      if (ev) xhr.dispatchEvent(ev)
    } catch (e) {}
  }

  function deliver(xhr, res, rawUrl) {
    var status = res.status || 200
    var bodyText = typeof res.rawText === 'string' ? res.rawText : JSON.stringify(res.body === undefined ? null : res.body)
    var delay = res.delay != null ? res.delay : 90 + Math.floor(Math.random() * 140)
    xhr.__mockTimer = setTimeout(function () {
      if (xhr.__mockAborted) return
      xhr.__mockDone = true
      defineOwn(xhr, 'readyState', 4)
      defineOwn(xhr, 'status', status)
      defineOwn(xhr, 'statusText', status === 200 ? 'OK' : 'Error')
      defineOwn(xhr, 'responseURL', rawUrl)
      defineOwn(xhr, 'responseText', bodyText)
      var rt = ''
      try {
        rt = xhr.responseType || ''
      } catch (e) {}
      var respVal = bodyText
      if (rt === 'json') {
        try {
          respVal = JSON.parse(bodyText)
        } catch (e) {
          respVal = null
        }
      } else if (rt === 'blob') {
        try {
          respVal = new Blob([bodyText], { type: res.blobType || 'application/octet-stream' })
        } catch (e) {}
      } else if (rt === 'arraybuffer') {
        try {
          respVal = new TextEncoder().encode(bodyText).buffer
        } catch (e) {}
      }
      defineOwn(xhr, 'response', respVal)
      defineOwn(xhr, 'getAllResponseHeaders', function () {
        return 'content-type: application/json;charset=UTF-8\r\ncache-control: no-store\r\n'
      })
      var handlers = ['onreadystatechange', 'onload', 'onloadend']
      fireEvent(xhr, 'readystatechange')
      fireEvent(xhr, 'load')
      fireEvent(xhr, 'loadend')
      // 双保险：部分内核下派发合成事件不会触发 IDL 事件处理属性时，显式调用一次
      handlers.forEach(function (h) {
        try {
          if (typeof xhr[h] === 'function') xhr[h](new Event(h.replace(/^on/, '')))
        } catch (e) {}
      })
    }, delay)
  }

  function installXhrMock() {
    if (typeof XMLHttpRequest === 'undefined') return
    var proto = XMLHttpRequest.prototype
    var nativeOpen = proto.open
    var nativeSend = proto.send
    var nativeSetRequestHeader = proto.setRequestHeader
    var nativeAbort = proto.abort

    proto.open = function (method, url, async) {
      try {
        this.__mock = null
        var targetUrl = ''
        try {
          targetUrl = new URL(String(url), window.location.href).href
        } catch (e) {
          targetUrl = String(url)
        }
        var parsed = parseUrl(String(url))
        if (parsed) {
          this.__mock = {
            method: String(method || 'GET').toUpperCase(),
            url: String(url),
            href: targetUrl,
            headers: {},
            aborted: false,
            done: false
          }
        }
      } catch (e) {}
      return nativeOpen.apply(this, arguments)
    }

    proto.setRequestHeader = function (name, value) {
      try {
        if (this.__mock) this.__mock.headers[String(name)] = String(value)
      } catch (e) {}
      return nativeSetRequestHeader.apply(this, arguments)
    }

    proto.send = function (body) {
      var m = this.__mock
      if (!m) return nativeSend.apply(this, arguments)
      var ctx
      try {
        var parsedUrl = parseUrl(m.url)
        ctx = {
          method: m.method,
          path: parsedUrl.path,
          query: parsedUrl.query,
          headers: m.headers,
          body: parseBody(body, m.headers)
        }
      } catch (e) {
        ctx = null
      }
      if (!ctx) return nativeSend.apply(this, arguments)
      try { (window.__PORTAL_MOCK_LOG__ = window.__PORTAL_MOCK_LOG__ || []).push({ t: Date.now(), m: ctx.method, p: ctx.path, b: JSON.stringify(ctx.body).slice(0, 500) }) } catch (e) {}
      var res
      try {
        res = handleRequest(ctx)
      } catch (e) {
        if (window.console && console.warn) console.warn('[mock-api] 处理失败，返回空响应:', e)
        res = { body: ok(null) }
      }
      var self = this
      deliver(this, res, m.href)
      return undefined
    }

    proto.abort = function () {
      var m = this.__mock
      if (m && !m.done) {
        m.aborted = true
        this.__mockAborted = true
        if (this.__mockTimer) clearTimeout(this.__mockTimer)
        try {
          fireEvent(this, 'abort')
          if (typeof this.onabort === 'function') this.onabort(new Event('abort'))
        } catch (e) {}
        return undefined
      }
      return nativeAbort.apply(this, arguments)
    }
  }

  // ============================== fetch 拦截（文件上传 / SSE 等场景） ==============================
  function installFetchMock() {
    if (typeof window.fetch !== 'function') return
    var nativeFetch = window.fetch.bind(window)
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : input && input.url ? input.url : ''
      var parsed = null
      try {
        parsed = parseUrl(url)
      } catch (e) {}
      if (!parsed) return nativeFetch(input, init)
      // SSE 长连接：返回永不结束的事件流，避免组件反复重连
      if (/\/sse\//.test(parsed.path)) {
        try {
          var stream = new ReadableStream({
            start: function (controller) {
              controller.enqueue(new TextEncoder().encode(': connected\n\n'))
            }
          })
          return Promise.resolve(
            new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' } })
          )
        } catch (e) {
          return Promise.resolve(new Response('', { status: 200, headers: { 'Content-Type': 'text/event-stream' } }))
        }
      }
      var method = 'GET'
      if (init && init.method) method = String(init.method).toUpperCase()
      else if (input && typeof input === 'object' && input.method) method = String(input.method).toUpperCase()
      var body = init && init.body ? init.body : null
      var headers = {}
      try {
        if (init && init.headers) {
          if (typeof Headers !== 'undefined' && init.headers instanceof Headers) {
            init.headers.forEach(function (v, k) {
              headers[k] = v
            })
          } else if (Array.isArray(init.headers)) {
            init.headers.forEach(function (pair) {
              headers[pair[0]] = pair[1]
            })
          } else {
            headers = init.headers
          }
        }
      } catch (e) {}
      var res
      try {
        res = handleRequest({ method: method, path: parsed.path, query: parsed.query, headers: headers, body: parseBody(body, headers) })
      } catch (e) {
        res = { body: ok(null) }
      }
      var text = typeof res.rawText === 'string' ? res.rawText : JSON.stringify(res.body === undefined ? null : res.body)
      return new Promise(function (resolve) {
        setTimeout(function () {
          resolve(
            new Response(text, {
              status: res.status || 200,
              headers: { 'Content-Type': 'application/json;charset=UTF-8' }
            })
          )
        }, 60)
      })
    }
  }

  installXhrMock()
  installFetchMock()
  if (window.console && console.info) {
    console.info('%c[预览模式] 已启用前端 Mock 数据层：所有 /api 请求由浏览器本地响应（纯界面演示，无真实后端）。', 'color:#409eff;font-weight:bold')
  }
})()
