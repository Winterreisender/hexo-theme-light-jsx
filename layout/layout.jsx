import { StrictMode } from "react";
import { HexoContext } from "./_component/HexoContext";
import Header from "./_partial/Header";
import BodyScripts from "./_partial/BodyScripts";
import Footer from "./_partial/Footer";
import Head from "./_partial/Head"
import Sidebar from "./_partial/Sidebar";

export default function Layout(props) {
  const { partial, body, config } = props;

  return <StrictMode><HexoContext value={props}>
    <html lang={config.language}>
    <Head></Head>
    <body>
      <Header />
      <div id="content" className="inner">
        <div id="main-col" className="alignleft">
          <main id="wrapper" dangerouslySetInnerHTML={{ __html: body }}></main>
        </div>
        <Sidebar></Sidebar>
        <div className="clearfix"></div>
      </div>
      <Footer />
      <BodyScripts />
    </body>
    </html>
  </HexoContext></StrictMode>
}
