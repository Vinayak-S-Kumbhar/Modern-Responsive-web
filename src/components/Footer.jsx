import style from "./css files/Footer.module.css";
import assets from "../assets/assets";
import { Link } from "react-router-dom";
import { motion } from "motion/react"

const Footer = ({DarkMode}) => {
    return <>
        <motion.center 
        initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.6}}
            viewport={{once: true}}
            className={DarkMode === false ? style.FooterDiv : style.FooterDivDark}> 
            <br /><br /><br />

            <div  className={style.Footer}>
                <div className={style.Box}>
                    <img src={DarkMode === false ? assets.logo : assets.logo_dark} alt="..."/>

                    <p className={style.footerP}>From strategy to execution, we craft digital solution that move your business forward</p>

                    <div className={style.Links}>
                        <a className={style.Link} href="#home" >Home</a>
                        <a className={style.Link} href="#services" >Services</a>
                        <a className={style.Link} href="#Our-Work" >Our Work</a>
                        <a className={style.Link} href="#Contact-Us" >Contact us</a>
                    </div>
                </div>

                <div className={style.Box2}>
                    <p className={style.p}>Subscribe to our newsletter</p>
                    <p className={style.p}>The latest news, articles, and resources, sent to your inbox weekly.</p>
                    <div className={style.emilBox}>
                        <input className={style.email} type="email" placeholder="Enter your email"/>
                        <button className={style.subscribeBtn}>Subscribe</button>
                    </div>
                    <br />
                </div>
                <hr />
                <p className={style.CopyPara}>Copyright2025</p>
                <div className={style.LinksDiv}>
                    <Link className={style.link1}to="" ><img src={assets.facebook_icon} /></Link>
                    <Link className={style.link1} to="" ><img src={assets.twitter_icon} /></Link>
                    <Link className={style.link1} to="" ><img src={assets.instagram_icon} /></Link>
                    <Link className={style.link1} to="" ><img src={assets.linkedin_icon} /></Link>
                </div>
                
            </div>
            
        </motion.center>
    </>
}

export default Footer;