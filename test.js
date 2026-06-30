//js has objects like below, which consistes of key value pairs
const user = {
    userName: "Test User",
    userAge: 26,
    userRole: "QA",
    userLocation: "Hyderabad",
    userManager: "Sample",
    manager: {
        managerName: "Sample Manager",
        managerLocation: "Chennai",
        address: {
            city: "Chennai",
            LocalAdddress: { 
                Streeet: "Sample Street",
                Area: "Sample Area",
                Pincode: 600001
            },
            state: "Tamil Nadu",
            country: "India"
        }
    }
}
 
console.log(user.userManager)
console.log(user.userName)
console.log(user)
console.log(user.manager.managerName)
console.log(user['manager']['managerLocation'])
console.log(user.manager.address.city)
console.log(user.manager.address.LocalAdddress.Pincode)

//. is used to acces at file level and .. is used at folder level




