import { useHexoContext } from "../_component/HexoContext"

export default function Footer() {
  const { config } = useHexoContext();
    return <footer id="footer" className="inner" ><div className="alignleft">
        &copy;
        {new Date().getFullYear()}
        { config.author || config.title }
      </div>
      <div className="clearfix"></div>
    </footer>
}
