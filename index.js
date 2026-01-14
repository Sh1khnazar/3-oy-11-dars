// 1-misol

// function mostFrequent(arr) {
// 	let count = {}
// 	let result = {}
// 	let maxCount = 0

// 	for (let item of arr) {
// 		count[item] = (count[item] || 0) + 1

// 		if (count[item] > maxCount) {
// 			maxCount = count[item]
// 			result.element = item
// 			result.count = maxCount
// 		}
// 	}

// 	return result
// }

// console.log(mostFrequent([1, 2, 3, 2, 4, 2, 5, 3, 3, 3]))

// 2-misol

// function evenCount(arr) {
// 	return arr.filter(num => num % 2 === 0).length
// }

// console.log(evenCount([1, 2, 3, 4, 5, 6, 7, 8]))

// 3-misol

// function uniqueArr(arr) {
// 	return [...new Set(arr)]
// }

// console.log(uniqueArr([1, 2, 3, 2, 4, 2, 5, 3, 3, 3]))

// 4-misol

// function reverseWords(str) {
// 	return str.split(' ').reverse().join(' ')
// }

// console.log(reverseWords('Salom mening ismim Shikh'))

// 5-misol

// function checkNumber(str) {
// 	return !isNaN(str) && str.trim() !== ''
// }

// console.log(checkNumber('1234a'))

// 6-misol

// function filterByE(arr) {
// 	return arr.filter(word => {
// 		let count = 0

// 		for (let char of word) {
// 			if (char === 'e') count++
// 		}

// 		return count >= 2
// 	})
// }

// console.log(filterByE(['apple', 'tree', 'pen', 'free']))

// 7-misol

// function isAlphabetical(arr) {
// 	return arr.filter(e => e === e.split('').sort().join(''))
// }

// console.log(isAlphabetical(['abc', 'dfj', 'acb', 'xyz']))

// 8-misol

// function toArray(num) {
// 	return num.toString().split('').map(Number)
// }

// function toNumber(arr) {
// 	return Number(arr.join(''))
// }

// console.log(toArray(235))
// console.log(toNumber([2, 3, 5]))

// 9-misol

// function measureDepth(arr) {
// 	if (!Array.isArray(arr)) return 0
// 	if (arr.length === 0) return 1
// 	return 1 + Math.max(...arr.map(measureDepth))
// }

// console.log(measureDepth([[[[[[[[[[[]]]]]]]]]]]))

// 10-misol

function sumDigits(num) {
	return num
		.toString()
		.split('')
		.map(Number)
		.reduce((acc, n) => acc + n, 0)
}

console.log(sumDigits(4567))
