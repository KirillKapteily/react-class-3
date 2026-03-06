import PropTypes from "prop-types"
import { FaClock } from "react-icons/fa"
import { FaStar } from "react-icons/fa"
import { FaChartLine } from "react-icons/fa"
import styled from "styled-components"


const Img = styled.img`
transition: all 5s cubic-bezier(0.075, 0.82, 0.165, 1);
  margin-top: 20px
 transform: scale(1.5);

&:hover{
      margin-top: 10px;
    margin-bottom: 10px;
}
`

const H1 = styled.h1`
font-size: 25px;
color: black;
  transition: cubic-bezier(0.075, 0.82, 0.165, 1) 1s;


&:hover{
    transform: scale(1.1);
color: gray;
}
`
const H2 = styled.h2`
font-size: 20px;
color: black;
  transition: cubic-bezier(0.075, 0.82, 0.165, 1) 1s;

&:hover{
transform: rotate(10deg);
color: gray;
}
`

const P = styled.p`
font-size: 15px;
  transition: cubic-bezier(0.075, 0.82, 0.165, 1) 1s;
color: black;

&:hover{
    transform: rotate(-10deg);
color: gray;
}
`

const Div = styled.div`
background-color: lightgreen;
border-radius: 30px;
margin-bottom: 20px;
padding: 50px;
`

export default function ReceipeInfo({ name, time, servings, calories, difficulty, image }) {
    return (
        <li>
            <Div>
                 <Img src={image} alt={name}/>
            <H1>{name}</H1>
            <H2>Time:{time} <FaClock /></H2>
            <P>Servings: {servings} <FaChartLine /></P>
            <P>Calories: {calories} <FaStar /></P>
            {/* <P>Difficulty: {difficulty} <FaStar /></P> */}
            </Div>
        </li>
    )
}

ReceipeInfo.propTypes = {
    name: PropTypes.string.isRequired,
    time: PropTypes.string,
    servings: PropTypes.number,
    calories: PropTypes.number,
    difficulty: PropTypes.number,
    image: PropTypes.string,
}