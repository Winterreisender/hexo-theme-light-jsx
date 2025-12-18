import Article from "./_partial/Article"
import { HexoContext } from "./_component/HexoContext"


export default function Post(props) {
    const {page} = props;
    return <HexoContext value={props}>
        <Article item={page} index={false}></Article>
    </HexoContext>
}
