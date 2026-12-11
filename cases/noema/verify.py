"""Repeat the Noema case study against a local installation with Z3 enabled."""

import asyncio

import z3

from noema.neurosymbolic.symbolic import SymbolicEngine


async def main():
    engine = SymbolicEngine()
    await engine.initialize()
    for minimum, maximum, candidate, expected, expected_verdict in (
        (0, 10, 5, True, "SAT"),
        (0, 10, 20, False, "UNSAT"),
        (10, 0, 5, False, "UNSAT"),
    ):
        graph = await engine.parse_task(
            {"requirements": [{"name": "x", "min": minimum, "max": maximum}]}
        )
        ok, violations, feedback = await engine.verify_solution_with_feedback(
            {"x": candidate}, graph
        )
        if ok != expected or feedback.verdict != expected_verdict:
            raise RuntimeError((ok, violations, feedback))
        if expected:
            assert not violations
        elif minimum <= maximum:
            assert violations == ["requirement_x_violated: value=20"]
            assert minimum <= int(feedback.counterexample["x"]) <= maximum
        else:
            assert violations == ["constraints_unsatisfiable"]
            assert tuple(feedback.unsat_core) == ("x",)
        print(f"min={minimum}, max={maximum}, x={candidate}: {feedback.verdict}")
        print(feedback.reason)


if __name__ == "__main__":
    print(f"Z3 {z3.get_version_string()}")
    asyncio.run(main())
