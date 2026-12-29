import { Carousel } from '@wavexzore/kern-ui'

export default function Demo() {
  return <Carousel label="循环公告" loop slides={[{id:"1",label:"A",content:<p>A</p>},{id:"2",label:"B",content:<p>B</p>}]} />
}
