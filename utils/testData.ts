
export function generateLeadData(){
    
    const timestamp = Date.now(); 

    return{
        name:  'Test Automation',
        email: `test.automation+${timestamp}@driverevel.com`,
        phone: `+346${Math.floor(10000000 + Math.random() * 89999999)}`
    }

}