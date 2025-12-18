import { useHexoContext } from "../_component/HexoContext"

export default function InternalSearch() {
  const {__} = useHexoContext()
  return <div class="search">
    <input type="search" name="q" results="0" placeholder={__('search')} />
  </div>
}
