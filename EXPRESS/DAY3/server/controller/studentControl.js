let arr = []

export const getStudentsData = (req, res) => {
    res.status(200).json(arr)
}

export const addStudent = (req, res) => {
    const { name, age } = req.body

    const obj = { id: Date.now(), name,age }

    arr.push(obj)

    res.status(201).json(obj)
}

export const getById = (req, res) => {
    const { id } = req.params

    const student = arr.find((e) => e.id == id)

    if (!student) {
        return res.status(404).json({ msg: "No Data Found" })
    }

    res.status(200).json(student)
}

