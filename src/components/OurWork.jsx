import style from "./css files/OurWork.module.css";
import assets from "../assets/assets";
import { teamData } from "../assets/assets";
import { motion } from "motion/react"

const OurWork = () =>{
    return <>
        <center className={style.Contener} id="Our-Work">
            <br /><br /><br ></br>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.6}}
            viewport={{once: true}}
            >
                <h1 className={style.heading}>Our latest work</h1>
                <p className={style.para}>From strategy to execution, we carft digital solutions that move your business forward</p>
            </motion.div>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.7}}
            viewport={{once: true}}
            >
                <div className={style.box}>
                    <img className={style.img}src={assets.work_mobile_app} alt="..."/>
                    <div>
                        <h5 className={style.Boxheading}>Mobile app marketing</h5>
                        <p className={style.info}>We turn bold ideas into powerful digital solutions that connect engage...</p>
                    </div>
                </div>

                <div className={style.box}>
                    <img className={style.img}src={assets.work_dashboard_management} alt="..."/>
                    <div>
                        <h5 className={style.Boxheading}>Dashboard management</h5>
                        <p className={style.info}>We help you to execute your plan and delivery result</p>
                    </div>
                </div>

                <div className={style.box}>
                    <img className={style.img}src={assets.work_fitness_app} alt="..."/>
                    <div>
                        <h5 className={style.Boxheading}>Fitness app promotion</h5>
                        <p className={style.info}>we help you to create a marketing strategy that drives result</p>
                    </div>
                </div>
            </motion.div>
            <br /><br />
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.8}}
            viewport={{once: true}}
            >
                <h1>Meet the team</h1>
                <p className={style.TPara}>A passionate team of digital experts dedicated to your brands success.</p>
            </motion.div>
            <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.9}}
            viewport={{once: true}}
             className={style.TeamBox}>
                {teamData.map((peple,index) => (
                    <div key={index} className={style.pepleBox}>
                        <div className={style.imgBox}>
                            <img className={style.PepleImage} src={peple.image} />
                        </div>
                        <div className={style.data}>
                            <b>{peple.name}</b>
                            <p className={style.title}>{peple.title}</p>
                        </div>
                    </div>
                ))}
            </motion.div>

            <br />
        </center>
    </>
}

export default OurWork;