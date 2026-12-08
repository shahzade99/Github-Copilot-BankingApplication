# Test Cases related to user interface

UI01: Verify log in page
- Go to this link https://bakkappan.github.io/Testers-Talk-Practice-Site/ 
- Enter username: TestersTalk and password as: TestersTalk
- Select Banking under "App Name"
- Click on Login
- You'll be asked to save your password, click on Not now
- Validate "Sample Banking Application" title is displayed
- Validate Logout button is displayed

UI02: Transfer 2K to account 123456789
- Go to this link https://bakkappan.github.io/Testers-Talk-Practice-Site/ 
- Enter username: TestersTalk and password as: TestersTalk
- Select Banking under "App Name"
- Click on Login and navigate to Transfers Page
- Under Transfers page, click on Quick transactions and select Transaction type=Transfer; Amount 2000; Transfer to Account = 123456789; description = "Initial amount" and click on submit
- You'll see Transaction confirmation page, verify the entered details as well as current balance and new balance to be positive and hit confirm
- You'll see Transaction successful page, print the transaction reference number along with data and time
- Validate Transfer Completed Successfully! message is displayed


UI03: Validate if newly transfered transaction is recorded or not in teh transaction history
- Go to this link https://bakkappan.github.io/Testers-Talk-Practice-Site/ 
- Enter username: TestersTalk and password as: TestersTalk
- Select Banking under "App Name"
- Click on Login and navigate to Transfers Page
- Under Transfers page, click on Quick transactions and select Transaction type=Transfer; Amount 2000; Transfer to Account = 123456789; description = "Initial amount" and click on submit
- You'll see Transaction confirmation page, verify the entered details as well as current balance and new balance to be positive and hit confirm
- You'll see Transaction successful page, print the transaction reference number along with data and time
- Go back to Transfers page and select Transaction history tab
- Verify created transaction number matched with transaction number show in latest transaction and aslo the ammount.

UI04: Verify Account reflect new total after X$ transaction
- Go to this link https://bakkappan.github.io/Testers-Talk-Practice-Site/ 
- Enter username: TestersTalk and password as: TestersTalk
- Select Banking under "App Name"
- Click on Login and navigate to Transfers Page
- Under Transfers page, click on Quick transactions and select Transaction type=Transfer; Amount 2000; Transfer to Account = 123456789; description = "Initial amount" and click on submit
- You'll see Transaction confirmation page, verify the entered details as well as current balance and new balance to be positive and hit confirm
- You'll see Transaction successful page, print the transaction reference number along with data and time
- Go back to transfers page and select Account Management
- Valdate Balance shown = last balance - transfer balance and print the last, transaction and new balance

UI05: Withdrawl more than current balance
- Go to this link https://bakkappan.github.io/Testers-Talk-Practice-Site/ 
- Enter username: TestersTalk and password as: TestersTalk
- Select Banking under "App Name"
- Click on Login and navigate to Transfers Page
- Under Account Management Page, note down the ammount shown as currentBalance.
- Under Transfers page, click on Quick transactions and select Transaction type=Withdrawl; Amount currentBalance+2000; description = "withdrawl>current balance" and click on submit
- Validate page displayeing error "Insufficient funds for this transaction"

UI06:Verify Bill payment is getting successfully
- Go to this link https://bakkappan.github.io/Testers-Talk-Practice-Site/ 
- Enter username: TestersTalk and password as: TestersTalk
- Select Banking under "App Name"
- Click on Login and navigate to Transfers Page
- Click Bill Payments Page, Bill Type = Gas; Service Provider = TexasGas; Account = 2484758; Amount 120$; Payment method = Checking Account and click Submit
- You'll see Bill Payment confirmation page, verify the entered details as well as current balance and new balance to be positive and hit confirm
- You'll see Transaction successful page, print the transaction reference number along with data and time
- Validate Bill Payment Completed Successfully! message is displayed