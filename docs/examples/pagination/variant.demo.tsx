import { Pagination } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Pagination page={6} pageSize={20} total={240} onPageChange={() => {}} onPageSizeChange={() => {}} aria-label="分页" />
  )
}
