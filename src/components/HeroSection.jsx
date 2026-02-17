import style from "./css files/HeroSection.module.css";
import assets from "../assets/assets";
import { company_logos } from "../assets/assets";
import { motion } from "motion/react"

const HeroSection = () => {
    
    return (
    <div  id="home" className="HeroSectionLight">
        <br /> <br /> <br /><br /><br/>
        <center>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.6}}
            viewport={{once: true}}

             className={style.reviev}>
                <img className={style.groopPeopleImg} src={assets.group_profile} />
                <p className={style.para}>Trusted by 10k+ people</p>
            </motion.div>
            <br />
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.7}}
            viewport={{once: true}}
            >
                <h1 className={style.heading}>Turning imagination into <span className={style.gradientText}>digital</span> impact.  </h1>
                <p className={style.heroPara}>Creating meaningful connections and   turnning big ideas into interactive digital experiences</p>
            </motion.div>

            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.8}}
            viewport={{once: true}}
            >
                <img className={style.heroImage} src={assets.hero_img} />
            </motion.div>
            <br /><br />

            <motion.p
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.9}}
            viewport={{once: true}}
            >Trusted by Leading Companies</motion.p>
            <br />

            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 1}}
            viewport={{once: true}}
            >
                {company_logos.map((img,index) => (
                    <img key={index} className={style.CompunyImg} src={img} alt="..."/>
                )) }
            </motion.div>
        </center>
    </div>
    )
}

export default HeroSection;