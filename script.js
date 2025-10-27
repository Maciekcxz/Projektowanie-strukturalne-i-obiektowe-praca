const character = {
    name: "damian",
    role: "peasant",
    level: -1,
    skills: ["weedsniffing", "stealing grandmas rent"],
    equipment: {
        weapon: "sausage",
        armor: "thrifted clothes",
        items: "dirty pants,5zloty",
    }
}










console.log(character.role)
console.log(character.name)

function createcharacter() {
    const charactername = "damian"

    const characterrole = "peasant"
    let skills = ["weedsniffing, stealing grandmas rent"]
    let equipment = {
        weapon: "sausage",
        armor: "thrifted clothes",
        items: "dirty pants,5zloty",
    }
}
    const mycharacter = createcharacter(charactername, characterrole)
    console.log(mycharacter)



function createcharacter(charactername, characterrole, skills, equipment) {
    return {
        name: username,
        role: username,
        level: -1,

        skills: ["weedsniffing, stealing grandmas rent"],
        equipment: {
            weapon: "sausage",
            armor: "thrifted clothes",
            items: "dirty pants,5zloty",


        }
    }


}

console.log(createcharacter("damiun", "peasant"))


