// Task 3: shortestTitle (Medium)
// Find the post with the shortest title.
//
// - Fetch API + "/posts?_limit=10".
// - Use reduce to find the post with the shortest title. Compare title.length.
// - Log the title and then its length.
//
// Expected result:
// qui est esse
// 12

const API = "https://jsonplaceholder.typicode.com";

// your code
async function main(){
    const res = await fetch(API+"/posts?_limit=10")
    const posts = await res.json()
     const shortest = posts.reduce((best, post) =>
    post.title.length < best.title.length ? post : best)
    console.log(shortest.title);
    console.log(shortest.title.length);
}
main()