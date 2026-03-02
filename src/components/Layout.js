import Head from "next/head";
import Styles from "./layout.module.css";
import utils from "../styles/utils.module.css"

const name = "テスト　太郎"

function Layout ({ children }) {
  return(
    <div className={Styles.container}>
      <Head>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <header className={Styles.header}>
        <img src="/images/profile.png" alt="プロフィール画像"/>
        <h1>{ name }</h1>
      </header>
      <main>
        {children}
      </main>
    </div>
  )
}

export default Layout;