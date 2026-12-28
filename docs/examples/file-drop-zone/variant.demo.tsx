import { FileDropZone } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <FileDropZone label="上传多个" multiple error="包含不支持的文件" onFiles={() => {}} />
  )
}
