export function getCurrentDate() {
    const currentDate = new Date();
    const options = {
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    }
    return currentDate.toLocaleDateString('en-GB', options)
}

export function getFullDate(){
    const currentDate = new Date();
    const options = {
        weekday: 'long',
        day: '2-digit',
        month: 'long'
    }
    return currentDate.toLocaleDateString('en-GB', options)    
}