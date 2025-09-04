function createBook(title, author) {
        return {
                title: title,
                author: author,
                getInfo() {
                        console.log(`Title: ${this.title}\nAuthor: ${this.author}`)
                }
        }
}

let books = []
for (let i = 0; i < 5; books[++i] = createBook(`book ${i}`, "author")){}

console.log(books[0] === books[4]) // false, duplication