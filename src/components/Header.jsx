import style from './css files/Header.module.css'
import assets from '../assets/assets';
import { Link } from "react-router-dom";
import { motion } from "motion/react"

const Header = ({DarkMode ,setDarkMode}) =>{
    return <motion.div
    initial={{opacity: 0 , y: -50}}
    animate={{opacity: 1, y: 0}}
    transition={{duration: 0.5, ease: 'easeOut'}}

     className={style.headerComp}>
    <div className={style.headBox}>
        <img className={style.logo}src={DarkMode === false ? assets.logo : assets.logo_dark} />

        <div className={style.Links}>
            <a className={`${style.Link} link`} href="#home">Home</a>
            <a className={`${style.Link} link`} href="#services">Services</a>
            <a className={`${style.Link} link`} href="#Our-Work">Our Work</a>
            <a className={`${style.Link} link`} href="#Contact-Us">Contact us</a>
        </div>
        
        <div className={style.ModAndBtn}>
        <div className={style.ModeDiv}> 
            <img src={DarkMode === false ? assets.moon_icon : assets.sun_icon}  onClick={() => {setDarkMode(!DarkMode)}}/>
        </div>
 
        <a className={style.ConnectBtn} href="#Contact-Us">Connect -{'>'}</a>
        </div>
    </div>
    </motion.div>

}

export default Header;