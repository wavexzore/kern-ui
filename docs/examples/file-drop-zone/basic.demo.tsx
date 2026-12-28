import { FileDropZone } from 'kern-ui'

export default function Demo() {
  return (
    <FileDropZone label="上传文件" hint="PDF 或 CSV，最大 10MB" onFiles={() => {}} />
  )
}
