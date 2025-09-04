function createBook(title, author) {
        return {
                title: title,
                author: author,
                getInfo() {
                        console.log(`Title: ${this.title}\nAuthor: ${this.author}`)
                }
        }
}

const voinaIMir = createBook("Война и мир", "Лев Толстой")
voinaIMir.getInfo()