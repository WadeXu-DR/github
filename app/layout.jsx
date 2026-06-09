import './globals.css';

export const metadata = {
  title: '神经外科最新研究进展报告 | 2026',
  description: '基于公开资料整理的神经外科最新研究进展报告。',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
