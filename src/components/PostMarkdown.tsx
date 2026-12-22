import ReactMarkdown from 'react-markdown'

// เนื้อหาบทความเก็บเป็น Markdown ในฟิลด์ content
// ReactMarkdown แปลงข้อความนั้นเป็นแท็ก HTML เช่น ## กลายเป็น h2
// ครอบด้วย div.markdown เพื่อให้สไตล์ใน index.css จับหัวข้อ ย่อหน้า และรายการได้
//
// ไม่แปลง Markdown เองด้วยการตัดสตริง
// เพราะหัวข้อ ย่อหน้า และรายการมีกฎซ้อนกัน ไลบรารีนี้จัดการให้แล้ว
function PostMarkdown({ content }: { content: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  )
}

export default PostMarkdown
