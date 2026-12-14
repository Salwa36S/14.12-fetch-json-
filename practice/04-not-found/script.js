// Task 4: notFound (Medium)
// See what fetch does when the server answers 404.
//
// - Fetch API + "/posts/999999". This post does not exist.
// - Log response.status and then response.ok.
// - If response.ok is false, log "Not found".
//
// Expected result:
// 404
// false
// Not found

const API = "https://jsonplaceholder.typicode.com";

// your code
async function main (){
    const resp = await fetch(API+"/posts/999999")
    
    console.log(resp.status)
    console.log(resp.ok)
    if(!resp.ok){
        console.log('Not found')
    
    }
}
main()