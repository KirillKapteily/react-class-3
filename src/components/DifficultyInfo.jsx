import PropTypes from "prop-types"
import styled from "styled-components"

const Li = styled.li`
background: #ffe600;
border-radius: 30px;
padding: 30px
`

const P = styled.p`
background: #ff0000;
font-size: 15px;
  transition: color 1s cubic-bezier(0.075, 0.82, 0.165, 1), transform 1s cubic-bezier(0.075, 0.82, 0.165, 1);
color: black;

&:hover{
    transform: rotate(-10deg);
color: gray;
}
`

const H3 = styled.h3`
color: black;
`

const Btn = styled.button`
 background: lightblue;

`

export default function DifficultyInfo({ difficulty }) {
    return (
        <Li>
            <H3>difficulty</H3>
            <Btn>{difficulty === 0
                ? (<>Easy</>)
                : difficulty === 1
                    ? (<>Medium</>)
                    : (<><P>Hard</P></>)}</Btn>
        </Li>
    )

}

DifficultyInfo.propTypes = {
    difficulty: PropTypes.number.isRequired
}