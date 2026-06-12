const http = require('http');

http.get('http://localhost:4177/', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const filterBarMatch = data.match(/<div class="filter-bar">[\s\S]*?<\/div>/);
    const exportBtnMatch = data.match(/<button id="exportBtn"[^>]*>.*?<\/button>/);
    const categoryFilterMatch = data.match(/<select id="categoryFilter"[^>]*>[\s\S]*?<\/select>/);
    const sourceChannelFilterMatch = data.match(/<select id="sourceChannelFilter"[^>]*>[\s\S]*?<\/select>/);
    const startDateMatch = data.match(/<input type="date" id="startDateFilter"[^>]*>/);
    const endDateMatch = data.match(/<input type="date" id="endDateFilter"[^>]*>/);
    
    console.log('=== 筛选栏检查 ===');
    console.log('筛选栏存在:', !!filterBarMatch);
    console.log('导出按钮存在:', !!exportBtnMatch);
    console.log('品类筛选存在:', !!categoryFilterMatch);
    console.log('来源渠道筛选存在:', !!sourceChannelFilterMatch);
    console.log('开始日期筛选存在:', !!startDateMatch);
    console.log('结束日期筛选存在:', !!endDateMatch);
    
    if (filterBarMatch) {
      console.log('\n=== 筛选栏内容 ===');
      console.log(filterBarMatch[0]);
    }
    
    if (exportBtnMatch) {
      console.log('\n=== 导出按钮 ===');
      console.log(exportBtnMatch[0]);
    }
  });
}).on('error', (err) => {
  console.error('请求失败:', err.message);
});
