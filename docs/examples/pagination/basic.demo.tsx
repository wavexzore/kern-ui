import { Pagination } from '@wavexzore/kern-ui'

export default function Demo() {
  return (
    <Pagination page={1} pageSize={20} total={120} onPageChange={() => {}} aria-label="分页" />
  )
}
