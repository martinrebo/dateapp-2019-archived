const edit_exercise_component = require("./edit-exercise.component")
// @ponicode
describe("componentDidMount", () => {
    let inst

    beforeEach(() => {
        inst = new edit_exercise_component.default()
    })

    test("0", () => {
        let callFunction = () => {
            inst.componentDidMount()
        }
    
        expect(callFunction).not.toThrow()
    })
})

// @ponicode
describe("onChangeDescription", () => {
    let inst

    beforeEach(() => {
        inst = new edit_exercise_component.default()
    })

    test("0", () => {
        let callFunction = () => {
            inst.onChangeDescription({ target: { value: "Dillenberg" } })
        }
    
        expect(callFunction).not.toThrow()
    })

    test("1", () => {
        let callFunction = () => {
            inst.onChangeDescription({ target: { value: "elio@example.com" } })
        }
    
        expect(callFunction).not.toThrow()
    })

    test("2", () => {
        let callFunction = () => {
            inst.onChangeDescription({ target: { value: "Elio" } })
        }
    
        expect(callFunction).not.toThrow()
    })

    test("3", () => {
        let callFunction = () => {
            inst.onChangeDescription(undefined)
        }
    
        expect(callFunction).not.toThrow()
    })
})

// @ponicode
describe("onChangeDuration", () => {
    let inst

    beforeEach(() => {
        inst = new edit_exercise_component.default()
    })

    test("0", () => {
        let callFunction = () => {
            inst.onChangeDuration({ target: { value: "elio@example.com" } })
        }
    
        expect(callFunction).not.toThrow()
    })

    test("1", () => {
        let callFunction = () => {
            inst.onChangeDuration({ target: { value: "Elio" } })
        }
    
        expect(callFunction).not.toThrow()
    })

    test("2", () => {
        let callFunction = () => {
            inst.onChangeDuration({ target: { value: "Dillenberg" } })
        }
    
        expect(callFunction).not.toThrow()
    })

    test("3", () => {
        let callFunction = () => {
            inst.onChangeDuration(undefined)
        }
    
        expect(callFunction).not.toThrow()
    })
})

// @ponicode
describe("onChangeDate", () => {
    let inst

    beforeEach(() => {
        inst = new edit_exercise_component.default()
    })

    test("0", () => {
        let callFunction = () => {
            inst.onChangeDate("32-01-2020")
        }
    
        expect(callFunction).not.toThrow()
    })

    test("1", () => {
        let callFunction = () => {
            inst.onChangeDate("01-01-2030")
        }
    
        expect(callFunction).not.toThrow()
    })

    test("2", () => {
        let callFunction = () => {
            inst.onChangeDate("01-01-2020")
        }
    
        expect(callFunction).not.toThrow()
    })

    test("3", () => {
        let callFunction = () => {
            inst.onChangeDate("01-13-2020")
        }
    
        expect(callFunction).not.toThrow()
    })

    test("4", () => {
        let callFunction = () => {
            inst.onChangeDate(undefined)
        }
    
        expect(callFunction).not.toThrow()
    })
})

// @ponicode
describe("onSubmit", () => {
    let inst

    beforeEach(() => {
        inst = new edit_exercise_component.default()
    })

    test("0", () => {
        let callFunction = () => {
            inst.onSubmit(-100)
        }
    
        expect(callFunction).not.toThrow()
    })

    test("1", () => {
        let callFunction = () => {
            inst.onSubmit(0)
        }
    
        expect(callFunction).not.toThrow()
    })

    test("2", () => {
        let callFunction = () => {
            inst.onSubmit(1)
        }
    
        expect(callFunction).not.toThrow()
    })

    test("3", () => {
        let callFunction = () => {
            inst.onSubmit(-5.48)
        }
    
        expect(callFunction).not.toThrow()
    })

    test("4", () => {
        let callFunction = () => {
            inst.onSubmit(100)
        }
    
        expect(callFunction).not.toThrow()
    })

    test("5", () => {
        let callFunction = () => {
            inst.onSubmit(Infinity)
        }
    
        expect(callFunction).not.toThrow()
    })
})
