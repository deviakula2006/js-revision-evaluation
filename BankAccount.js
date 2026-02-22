function createBankAccount(intialBalance =0){
 let balance=intialBalance;
 let transaction=[];
 function deposit(amount){
    if(amount<=0){
        return "Invalid deposit amount"
    }
    balance+=amount
    transaction.push("Deposited :${amount}")
    return `Deposited ${amount}`
 }
 function withdraw(amount){
    if(amount<=0){
        return "Invalid withdraw amount"
    }
    balance-=amount
    transaction.push("Withdraw:${amount}")
    return `Withdraw ${amount}`
 }
 function getBalance(){
    return balance
 }
 function getTransactionHistory(){
    return transactions
 }
 return{
    deposit,
    withdraw,
    getBalance,
    getBalance,
    getTransactionHistory
 }
}