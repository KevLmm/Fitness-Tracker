function PlanDisplay( { plan } ) {
        return (
            <div className="plan-section">
                <h2>{plan.title}</h2>
            <p>{plan.description}</p>

            <div className="plan-list">
                {plan.days.map((d) => (
                    <div key = {d.day} className="plan-day">
                        <h3>{d.day}: {d.focus}</h3>
                        <p>{d.details}</p>
                    </div>
                ))}
            </div>
            </div>
        )
}

export default PlanDisplay