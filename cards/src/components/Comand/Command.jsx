import React from 'react'
import { useState } from 'react'

const Command = ({ currentCard, setCurrentCard }) => {
    return (
        <div>
            <button onClick={() => setCurrentCard(currentCard - 1)}>Previous</button>
            <button>Flip Card</button>
            <button onClick={() => setCurrentCard(currentCard + 1)}>Next</button>
        </div>
    )
}
export default Command