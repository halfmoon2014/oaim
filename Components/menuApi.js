const menuList = [
  {
    id: 1,
    mc: 'React Native',
    url: 'https://reactnative.dev/',
  },
  {
    id: 2,
    mc: '百度..',
    url: 'https://www.baidu.com/',
  },
  {
    id: 3,
    mc: '扫码测试页',
    url:
      'data:text/html;charset=utf-8,' +
      encodeURIComponent(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <style>
              body { font-family: sans-serif; padding: 24px; }
              button { font-size: 18px; padding: 12px 16px; }
              #result { margin-top: 16px; word-break: break-all; }
            </style>
          </head>
          <body>
            <h3>浏览器扫码测试页</h3>
            <button onclick="scan()">打开扫码</button>
            <div id="result">等待扫码结果...</div>
            <script>
              async function scan() {
                try {
                  if (!window.NativeScanner || !window.NativeScanner.openScan) {
                    document.getElementById('result').innerText = '当前环境不支持扫码桥接';
                    return;
                  }

                  const result = await window.NativeScanner.openScan();
                  document.getElementById('result').innerText = '扫码结果：' + result;
                } catch (error) {
                  document.getElementById('result').innerText = '扫码失败：' + error.message;
                }
              }
            </script>
          </body>
        </html>
      `),
  },
  {
    id: 4,
    mc: '示例接口',
    url: 'https://jsonplaceholder.typicode.com/todos/1',
  },
];

export const getMenuList = () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(menuList);
    }, 300);
  });
};
