function Function1(a, b, func) {
        this.getResult = function() {
                return func(a, b)
        }
}

function sum(a ,b) {
        return a + b
}
const calcnum = new Function1(4, 5, sum)
calcnum.getResult()