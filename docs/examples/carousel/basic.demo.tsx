import { Carousel } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Carousel label="公告" slides={[{id:"1",label:"公告一",content:<p>第一条公告</p>},{id:"2",label:"公告二",content:<p>第二条公告</p>}]} />
}
