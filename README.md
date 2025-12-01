PROJECT SPEC

CS2810 – Team Project and CS3811 – Team Project in HCI
Initial Project Description
A Restaurant Management System (ARMS)
Oaxaca is a restaurant group that has been slowly growing its London and UK presence over the
last 10 years and now they have 25 restaurants. When they started in 2007 their competitive
advantage was their menu, a unique style of Mexican street food and their table service.
Recently they have noticed that a number of competitors have gone to market with a similar
strategy: a unique menu and great table service. Their Chief Operations Officer (COO)
fundamentally believes that to out compete Oaxaca will need to outgrow their competition by
opening more restaurants at a faster rate than they’ve been doing so.
There is a problem though. Hiring and training people fast enough to fill the staffing needs for the
restaurants is hard under normal circumstances but, at this elevated rate of growth, the COO is
worried that their customer service is going to suffer and so undermine a key part of their current
advantage.
The COO of Oaxaca has reached out to us to see if there is some way we can help them mitigate
this issue by reducing the staffing and/or training needs of their restaurants with technology. Our
goal is to look at their existing processes and identify ways in which we can use technology to help
them grow faster.
We’ve identified one particular area of the business that requires a lot of staffing and training:
waiting tables. Waiting staff at Oaxaca are responsible for:
* welcoming and seating customers.
* taking customers’ orders when they are ready.
* communicating customer orders to the kitchen staff.
* serving meals to customers once prepared by the kitchen staff.
* checking up on customers during their meal to identify and solve any issues.
* identifying when customers are finished, providing them with a bill and taking payment.
* cleaning up after customers have eaten.
The parts that require the most training are:
* learning the menu.
* talking to customers.
* efficiently communicate with kitchen staff.
* using the till to enter orders, produce bills and take payments.
* dealing with customer issues.
We need to produce some software that reduces the need for hiring and training waiting staff while
not reducing the level of customer care and attention that is a core part of Oaxaca’s competitive
advantage. This means that the software that we create needs to provide:
* a fast, intuitive UI that someone doesn’t need to be trained to use.
* accurate and complete data about relevant parts of the restaurant (no one will be happy if their
orders are “lost”).
* a secure (but not cumbersome) authentication system that prevents bad actors from capturing any
customer data and tampering with restaurant data.
The software will be tested in a single restaurant and, provided it successfully reduces the staffing
needs and training time, it will be rolled out to all existing ones and all new restaurants opened after
that. It is likely that as we test out the software that details we didn’t consider at first will become
apparent. We will discover that processes that appear simple now have more depth than we
anticipated.



Individual Report – David John

1.
 
The function deleteCustomer is used in ManagerDashboard.js to allow managers to delete a customer from the database. Declaring it as asynchronous (async) enables handling network requests, which is necessary for database access. The function takes customerId as a parameter since it uniquely identifies each customer. Window.confirm displays a pop-up with “OK” and “CANCEL” options, ensuring user confirmation before deletion. An if statement checks if the user confirms, preventing accidental deletions. A fetch request then sends an HTTP DELETE request to remove the customer from the server. The await keyword ensures the request is completed before proceeding. The URL dynamically includes customerId to target the correct customer, and {method: "DELETE”} signals that a deletion should occur. Another if statement checks response.ok, which returns true if the request is successful (HTTP status 200-299). If successful, .filter() creates a new array excluding the deleted customer, and setCustomers(updatedCustomers) updates the UI in real time without needing a page refresh. I have also included some error handling like console.error("Failed to delete customer"), which logs failures and a try/catch block that prevents crashes by logging unexpected errors.
This function supports the user story: As an administrator, I want to remove customers from the system to maintain an accurate and up-to-date customer database. By ensuring confirmation, status updates, and error handling, it enhances usability and reliability.
2.

******	******	Complexity (L/A/H)	Function Point value
EI	Register client (Story 1)	L	3
EO	Total spent by clients (Story 2)	A	5
EQ	View all orders (Story 3)	A	4
ILF	Client table	A	10
	Order Table	A	10
EIF	Order Status Table	L	5
*	*	*	UFC = 37
EI – Register client (Story 1), FPA value = 3, Complexity = Low
-	Name, date of birth, address, phone, email = DETs
-	Need client table = FTR
-	On-line data entry, minimal processing
EO – Total spent by clients (Story 2), FPA value = 5, Complexity = Average
-	Date of birth, the amount spent in a restaurant since registering details = DETs
-	Need client table = FTR
-	Some complex processing for computing amount spent in restaurant, and arrange by age group
EQ – See all orders (Story 3), FPA value = 4, Complexity = Average
-	Order ID, table number, time places, time last changed, notes, order status name = DETs
-	Need order table and order status table = FTRs
-	Lots of querying across two FTRs, with several DETs
ILF  
-	Client table, FPA Value = 10, Stores client data, which is used in a lot of functions, lots of important fields, Complexity = Average
-	Order table, FPA Value = 10, Stores order related data, used in a lot of functions, lots of fields, Complexity = Average
-	Order details are a RET
EIF 
-	Order Status table, FPA value = 5, Stores current order details(RET), not a lot of fields, needs to be updated accordingly, Complexity. = Low

3. 
Through my experience of using Scrum in our team project, I learned the importance of incremental and frequent changes. For example, when integrating the backend and frontend, we initially faced challenges managing multiple endpoints. However, breaking the work into small deliverables during our Scrum meetings, by adding two or three endpoints at a time, makes the overall process more efficient. Scrum also provided a value of commitment and openness, through regular meetings we ensured we stayed accountable, while sprint reviews provided transparency about our progress and further obstacles. For example, during a sprint, we identified that our frontend needed to be more visually appealing and user-friendly. Because of our open discussions, we quickly adjusted our implementation. From a professional perspective, ethical principles are important when using the Scrum methodology. By following Scrum values, like integrity and responsibility, we upheld practices like clear and consistent documentation and effective communication. In addition, working in a large team requires collaboration and respect, mirroring real-world standards when working. Overall, this project highlighted the importance of teamwork, adaptability and maintaining professional standards, with Scrum helping a lot in keeping those.

4. 
In our project, writing robust code was essential to ensure reliability, especially when handling status updates and order management. The two key principles of robust code that helped us when writing this code were design by contract and defensive programming. Design by contract helped define clear conditions, like when implementing the placeOrder () method, we ensured the following conditions: a precondition of the order containing at least one item that was linked to a table and a postcondition ensured that after execution, the order was saved in the database with PENDING status and assigned a unique order id. Defensive programming also allowed us to handle inputs and failures. For example, for the getOrderDetails() method, instead of assuming a valid ID, we validated it before querying the database, returning a structured error message, if it was invalid. To prevent system crashes, we used try-catch blocks, logging errors and returning error responses when necessary. Another example is when two waiters tried updating the same table, we used synchronised transactions to prevent data mishandling. By applying these principles, we improved stability, maintainability and security, ensuring a smoother user experience and allowing us to follow professional coding standards, minimising mistakes.
