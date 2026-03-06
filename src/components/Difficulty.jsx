import DifficultyInfo from "./DifficultyInfo"
import styled from "styled-components"

const Ul = styled.ul`
display: flex;
list-style: none;
justify-content: center;
gap: 200px;
`



export default function Difficulty({ difficulty }) {
    return (
<div>

        <Ul>
            {
                difficulty.map(diff => {
                    return (
                        <DifficultyInfo
                            difficulty={diff.difficulty}
                        />
                    )
                })
            }
        </Ul>
</div>
        
    )
}