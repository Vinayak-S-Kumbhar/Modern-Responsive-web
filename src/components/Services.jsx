import style from "./css files/Services.module.css";
import assets from "../assets/assets";
import { motion } from "motion/react"

const Services = () =>{
    return <>
    <center id="services">
        <br /><br />
        <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.6}}
            viewport={{once: true}}>
            <h1 className={style.heading}>How can we help?</h1>
            <p className={style.para}>From strategy to execution, we craft digital solution that move your business forward.</p>
        </motion.div>
        <br />
        <center className={style.infoContener}>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.7}}
            viewport={{once: true}}

             className={`${style.box} box`}>
                <div className={style.imgDiv}>
                    <img className={style.image} src={assets.ads_icon} />
                </div>
                <div className={style.contentDiv}>
                    <h5>Advertising</h5>
                    <p>We turn bold ideas into powerful digital solutions that connect engage...</p>
                </div>
            </motion.div>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.8}}
            viewport={{once: true}}

             className={`${style.box} box`}>
                <div className={style.imgDiv}>
                    <img className={style.image} src={assets.ads_icon} />
                </div>
                <div className={style.contentDiv}>
                    <h5>Advertising</h5>
                    <p>We turn bold ideas into powerful digital solutions that connect engage...</p>
                </div>
            </motion.div>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.9}}
            viewport={{once: true}}

             className={`${style.box} box`}>
                <div className={style.imgDiv}>
                    <img className={style.image} src={assets.ads_icon} />
                </div>
                <div className={style.contentDiv}>
                    <h5>Advertising</h5>
                    <p>We turn bold ideas into powerful digital solutions that connect engage...</p>
                </div>
            </motion.div>
            <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 1}}
            viewport={{once: true}}

            className={`${style.box} box`}>
                <div className={style.imgDiv}>
                    <img className={style.image} src={assets.ads_icon} />
                </div>
                <div className={style.contentDiv}>
                    <h5>Advertising</h5>
                    <p>We turn bold ideas into powerful digital solutions that connect engage...</p>
                </div>
            </motion.div>
        </center>
        
        
    </center>

    </>
}

export default Services;