import React, { useState } from "react";

export default function App() {
    const initialTeams = [
        { name: "Real Madrid", points: 0 },
        { name: "Barcelona", points: 0 },
        { name: "Bayern München", points: 0 },
        { name: "PSG", points: 0 },
    ];

    const [teams, setTeams] = useState(initialTeams);
    const [groupMatches, setGroupMatches] = useState([]);
    const [semiMatches, setSemiMatches] = useState([]);
    const [finalMatch, setFinalMatch] = useState("");
    const [winner, setWinner] = useState(null);
    const [groupDone, setGroupDone] = useState(false);
    const [semiDone, setSemiDone] = useState(false);

    function playMatchSimple(team1, team2) {
        const goals1 = Math.floor(Math.random() * 5);
        const goals2 = Math.floor(Math.random() * 5);

        let p1 = 0, p2 = 0;
        if (goals1 > goals2) p1 = 3;
        else if (goals1 < goals2) p2 = 3;
        else { p1 = 1; p2 = 1; }

        return { goals1, goals2, points1: p1, points2: p2 };
    }

    function simulateGroupStage() {
        let updated = teams.map(t => ({ ...t, points: 0 }));
        let played = [];

        for (let i = 0; i < updated.length; i++) {
            for (let j = i + 1; j < updated.length; j++) {
                const res = playMatchSimple(updated[i], updated[j]);

                updated[i].points += res.points1;
                updated[j].points += res.points2;

                played.push(`${updated[i].name} ${res.goals1} - ${res.goals2} ${updated[j].name}`);
            }
        }

        updated.sort((a, b) => b.points - a.points);

        setTeams(updated);
        setGroupMatches(played);
        setGroupDone(true);

        setSemiMatches([]);
        setFinalMatch("");
        setSemiDone(false);
        setWinner(null);
    }

    function simulateSemiFinals() {
        if (!groupDone) {
            alert("Bitte zuerst die Gruppenphase simulieren.");
            return;
        }

        const t = [...teams];
        if (t.length < 4) {
            alert("Nicht genug Teams für Halbfinale.");
            return;
        }

        const sf1 = playMatchSimple(t[0], t[3]);
        const sf1Winner = sf1.goals1 >= sf1.goals2 ? t[0] : t[3];
        const sf1Str = `${t[0].name} ${sf1.goals1} - ${sf1.goals2} ${t[3].name} → Sieger: ${sf1Winner.name}`;

        const sf2 = playMatchSimple(t[1], t[2]);
        const sf2Winner = sf2.goals1 >= sf2.goals2 ? t[1] : t[2];
        const sf2Str = `${t[1].name} ${sf2.goals1} - ${sf2.goals2} ${t[2].name} → Sieger: ${sf2Winner.name}`;

        setSemiMatches([sf1Str, sf2Str]);
        setSemiDone(true);

        setFinalMatch("");
        setWinner(null);
    }

    function simulateFinal() {
        if (!semiDone) {
            alert("Bitte zuerst das Halbfinale simulieren.");
            return;
        }

        const winners = semiMatches.map(str => {
            const parts = str.split("→ Sieger: ");
            return parts[1].trim();
        });

        if (winners.length !== 2) {
            alert("Halbfinal-Sieger nicht bekannt.");
            return;
        }

        const teamA = { name: winners[0] };
        const teamB = { name: winners[1] };

        const finalRes = playMatchSimple(teamA, teamB);
        const champ = finalRes.goals1 >= finalRes.goals2 ? teamA.name : teamB.name;
        const finalStr = `${teamA.name} ${finalRes.goals1} - ${finalRes.goals2} ${teamB.name} → Sieger: ${champ}`;

        setFinalMatch(finalStr);
        setWinner(champ);
    }

    return (
        <div style={{ padding: 20, fontFamily: "Arial, sans-serif", maxWidth: 700 }}>
            <h1>Mini Champions League Simulation</h1>

            <div style={{ marginBottom: 12 }}>
                <button onClick={simulateGroupStage}>Gruppenphase simulieren</button>{" "}
                <button onClick={simulateSemiFinals} disabled={!groupDone}>
                    Halbfinale simulieren
                </button>{" "}
                <button onClick={simulateFinal} disabled={!semiDone}>
                    Finale simulieren
                </button>
            </div>

            <section>
                <h2>Gruppenphase — Spiele</h2>
                {groupMatches.length === 0 ? <p>(noch keine Spiele)</p> : (
                    <ul>
                        {groupMatches.map((m, i) => <li key={i}>{m}</li>)}
                    </ul>
                )}
            </section>

            <section>
                <h2>Tabelle</h2>
                <ol>
                    {teams.map((t, i) => (
                        <li key={i}>{t.name} — {t.points} Punkte</li>
                    ))}
                </ol>
            </section>

            <section>
                <h2>Halbfinale</h2>
                {semiMatches.length === 0 ? <p>(noch nicht simuliert)</p> : (
                    <ul>
                        {semiMatches.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                )}
            </section>

            <section>
                <h2>Finale</h2>
                {finalMatch ? <p>{finalMatch}</p> : <p>(noch nicht simuliert)</p>}
            </section>

            {winner && (
                <h2 style={{ color: "green" }}> Sieger: {winner} </h2>
            )}
        </div>
    );
}
