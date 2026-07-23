import { getDb, initTables, saveDb } from './db.js';

const seed = async () => {
  const db = await getDb();
  await initTables();

  db.run('DELETE FROM nursing_homes');
  db.run('DELETE FROM articles');
  db.run('DELETE FROM services');
  db.run('DELETE FROM courses');
  db.run('DELETE FROM brands');
  db.run('DELETE FROM stats');

  const homes = [
    ['泰康之家·申园', '上海', '松江区', '上海市松江区广富林路', '11600元/月', 2100, '养老社区CCRC', '民办', '泰康之家·申园是泰康保险集团旗下的高端养老社区，配备二级康复医院，提供独立生活、协助生活、专业护理、记忆照护一站式服务。', '医养结合,CCRC社区,康复医院,园林式环境', '/images/home1.jpg', '400-xxx-xxxx', 4.8],
    ['北京丰台区老吾老五里店养老院', '北京', '丰台区', '北京市丰台区五里店', '3600元/月', 560, '综合性养老机构', '民办', '五里店养老院是集养老、医疗、康复、护理为一体的综合性养老机构，配备专业医护团队，提供24小时照护服务。', '医保定点,康复理疗,营养餐食,文娱活动', '/images/home2.jpg', '400-xxx-xxxx', 4.3],
    ['厦门象屿慈爱老年养护中心', '厦门', '湖里区', '厦门市湖里区', '5500元/月', 850, '养老社区CCRC', '民办非', '象屿慈爱老年养护中心由象屿集团捐资兴建，引进国际先进养老理念，打造全龄段持续照料退休社区。', 'CCRC,花园社区,智能化管理,老年大学', '/images/home3.jpg', '400-xxx-xxxx', 4.6],
    ['常青社·学苑医养中心', '成都', '郫都区', '成都市郫都区', '3900元/月', 274, '综合性养老机构', '民办', '学苑医养中心依托高校资源，打造医教研融合的特色养老模式，提供全方位医养服务。', '高校合作,医养融合,康复理疗,老年大学', '/images/home4.jpg', '400-xxx-xxxx', 4.4],
    ['上海闵行区玖玖江南养护院', '上海', '闵行区', '上海市闵行区', '3980元/月', 274, '综合性养老机构', '民办非', '玖玖江南养护院引入台湾养老管理模式，提供精细化、人性化的养老服务。', '台湾模式,精细化照护,认知症照护,社区融合', '/images/home5.jpg', '400-xxx-xxxx', 4.5],
    ['五星国投健康长者公寓', '常州', '钟楼区', '常州市钟楼区', '3000元/月', 230, '老年公寓', '公办民营', '五星国投健康长者公寓是国有资本投资的高品质老年公寓，性价比优越。', '国企背景,性价比高,交通便利,配套齐全', '/images/home6.jpg', '400-xxx-xxxx', 4.2],
  ];
  for (const h of homes) {
    db.run('INSERT INTO nursing_homes (name, city, district, address, price_range, beds, type, nature, description, features, images, phone, rating) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)', h);
  }

  const articles = [
    ['银发经济规模即将突破10万亿元', '我国60岁以上老年人口已达3.2亿，银发经济规模即将突破10万亿元大关。', '产业观察', '长青研究社', '/images/article1.jpg', '2026-06-12', 2856],
    ['京东下场干养老：银发赛道迎来互联网巨头', '京东集团与北京市民政局签署战略合作协议，共同推动养老服务线上线下融合。', '产业观察', '苏晰', '/images/article2.jpg', '2026-05-15', 3421],
    ['上海爷叔阿姨抢着面试！3.2亿银发族开启职业第二春', '上海普陀区一场特殊的招聘面试引发全网关注。', '产业观察', '链老网', '/images/article3.jpg', '2026-06-01', 1987],
    ['2026年7月郑州养老院最新排行', '郑州主城区民政备案医养结合养老院收费标准与精选推荐。', '养老讯息', '链老网', '/images/article4.jpg', '2026-07-20', 1567],
    ['重磅新规！"银发打工人"终于有了法律"护身符"', '人社部等五部门联合发布超龄劳动者权益保障暂行规定。', '政策法规', '链老网', '/images/article5.jpg', '2026-05-27', 4230],
    ['什么是农村互助养老？', '农村互助养老是一种基于农村社区和亲缘地缘关系的养老模式。', '养老百科', '链老网', '/images/article6.jpg', '2024-01-28', 892],
  ];
  for (const a of articles) {
    db.run('INSERT INTO articles (title, summary, category, author, cover_image, published_at, views) VALUES (?,?,?,?,?,?,?)', a);
  }

  const services = [
    ['康养旅居', '康养旅居', '候鸟式康养旅居，享受全国优质养老目的地', '2980元起', '/images/svc1.jpg', '链老旅居'],
    ['家庭保洁', '家政服务', '专业家庭深度保洁，让居家环境更洁净舒适', '150元/次', '/images/svc2.jpg', '链老家政'],
    ['血压智能监测', '健康监测', '智能血压仪实时监测，数据同步至子女手机', '299元', '/images/svc3.jpg', '链老健康'],
    ['适老化改造', '综合服务', '专业适老化改造方案，打造安全居家环境', '5000元起', '/images/svc4.jpg', '链老改造'],
    ['成人纸尿裤', '日用耗材', '高品质成人护理用品，厂家直供优惠', '89元/包', '/images/svc5.jpg', '链老商城'],
    ['住家保姆', '家政服务', '专业持证住家保姆，24小时贴心照护', '5000元/月', '/images/svc6.jpg', '链老家政'],
    ['康复辅具租赁', '康复辅具', '轮椅、助行器、护理床等康复辅具租赁', '200元/月起', '/images/svc7.jpg', '链老康复'],
    ['法律援助', '保障保全', '专业老年法律咨询，维护老年人合法权益', '免费咨询', '/images/svc8.jpg', '链老法务'],
  ];
  for (const s of services) {
    db.run('INSERT INTO services (name, category, description, price, image, provider) VALUES (?,?,?,?,?,?)', s);
  }

  const courses = [
    ['智能手机入门', '科技', '从零开始教您使用智能手机，让生活更便捷', '王老师', '10课时', 10, 12890],
    ['八段锦养生操', '健身', '传统八段锦教学，强身健体，延年益寿', '李教练', '8课时', 8, 23450],
    ['国画花鸟技法', '艺术', '学习国画花鸟基础技法，陶冶情操', '张教授', '12课时', 12, 8760],
    ['健康养生食谱', '生活', '科学搭配一日三餐，吃出健康好身体', '刘营养师', '6课时', 6, 15670],
    ['太极拳基础', '健身', '24式简化太极拳完整教学', '陈师傅', '14课时', 14, 32100],
    ['手机摄影与修图', '科技', '学会用手机记录美好生活瞬间', '赵老师', '8课时', 8, 10980],
    ['声乐基础训练', '艺术', '科学发声方法，让歌声更动听', '周教授', '10课时', 10, 7650],
    ['中医养生保健', '健康', '学习中医养生知识，守护全家健康', '孙医师', '12课时', 12, 19870],
  ];
  for (const c of courses) {
    db.run('INSERT INTO courses (title, category, description, instructor, duration, lessons, students) VALUES (?,?,?,?,?,?,?)', c);
  }

  const brands = [
    ['泰康之家', '/brands/taikang.png', '保险+医养领军品牌'],
    ['福寿康', '/brands/fushoukang.png', '居家康复护理专家'],
    ['北京康养', '/brands/beijing.png', '首都养老产业标杆'],
    ['小康之家养老', '/brands/xiaokang.png', '普惠养老先行者'],
    ['乐慈养老', '/brands/leci.png', '社区养老服务品牌'],
    ['康而寿', '/brands/kangershou.png', '健康养老创新品牌'],
  ];
  for (const b of brands) {
    db.run('INSERT INTO brands (name, logo, description) VALUES (?,?,?)', b);
  }

  const stats = [
    ['nursing_homes', '29000', '累计入驻养老院'],
    ['brands', '290', '平台累计品牌'],
    ['articles', '29000', '累计发布资讯'],
    ['visits', '99万+', '累计服务人次'],
  ];
  for (const s of stats) {
    db.run('INSERT INTO stats (key, value, label) VALUES (?,?,?)', s);
  }

  saveDb();
  console.log('Seed data inserted successfully!');
};

seed().catch(console.error);
