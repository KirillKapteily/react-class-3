import ReceipeInfo from "./RecipeInfo"
import styled from "styled-components"


const Ul = styled.ul`
display: flex;
list-style: none;
gap: 10px;
`

export default function RecipiesIn({ producut }) {
    return (
        <Ul>
            {
                producut.map(info => {
                    return(
                        <ReceipeInfo
                        key={info.name}
                        name={info.name}
                        time={info.time}
                        servings={info.servings}
                        calories={info.calories}
                        image={info.image}
                    />
                    )
                })
            }
        </Ul>
    )
}
