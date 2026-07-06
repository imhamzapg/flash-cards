const Questions = ({ questions }) => {

    return (
        <div>
            <h1>Questions</h1>
            {questions.map((question) => (
                <div key={question.id}>
                    <p>{question.question}</p>
                </div>
            ))}
        </div>
    )
}

export default Questions