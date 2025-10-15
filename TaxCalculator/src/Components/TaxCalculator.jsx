import React,{useState}from 'react'
class TaxCalculator extends React.Component
{
    constructor()
    {
        super();
        this.state = {
            fullname : "",
            Nationality : "",
            gender : "",
            income : 0
        };
        this.handleFullName = this.handleFullName.bind(this);
        this.handeleNationality = this.handeleNationality.bind(this);
        this.handleGender = this.handleGender.bind(this);
        this.handleIncome = this.handleIncome.bind(this);
        this.handleReset = this.handleReset.bind(this);
        this.handleGetTax = this.handleGetTax.bind(this);
    }
    handleFullName(event)
    {
        console.log(event.target.value);
        this.setState({fullname : event.target.value})
    }
    handeleNationality(event)
    {
        console.log(event.target.value);
        this.setState({Nationality:event.target.value})
    }
    handleGender(event)
    {
        console.log(event.target.value);
        this.setState({gender : event.target.value});
    }
    handleIncome(event)
    {
        console.log(event.target.value);
        this.setState({income: event.target.value});
    }
    handleReset(event)
    {
        this.setState({fullname : "",
            Nationality : "",
            gender : "",
            income : 0})
    }
    handleGetTax(event)
    {
        event.preventDefault();
        const keys = Object.keys(this.state);
        let bool = 1;
        for(let i=0;i<keys.length;i++)
        {
            if(this.state[keys[i]] == false)
            {
                console.log("Enter the details please");
                bool = 0;
                return;
            }
        }
        if(bool == true)
        {
            console.log("You entered all the details");
            console.log(keys);
            for(let i=0;i<keys.length;i++){
                this.state[keys[i]] = "";
            }
            this.setState({income:""});
        }
        
    }
    render()
    {
        return (
            <div onSubmit={this.handleGetTax}>
                <form>
                    <table>
                        <tr><h1>Tax Calculator</h1></tr>
                        <tr>
                            <td>Fullname :</td>
                            <td><input type="text" value={this.state.fullname} onChange={this.handleFullName}></input></td>
                        </tr>
                        <tr>
                            <td>
                                Nationality :
                            </td>
                            <td>
                                <select onChange={this.handeleNationality} value={this.state.Nationality}>
                                    <option value="0">Select</option>
                                    <option value="1">Indian</option>
                                    <option value="2">NRI</option>
                                </select>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                Gender :
                            </td>
                            <td>
                                <label><input type="radio" name="gender" value="male" onChange={this.handleGender}></input>Male</label>
                                <label><input type="radio" name="gender" value="female" onChange={this.handleGender}></input>female</label>
                            </td>
                        </tr>
                        <tr>
                            <td>Income in Lakhs :</td>
                            <td><input type="number" value={this.state.income} onChange={this.handleIncome}></input></td>
                        </tr>
                        <tr>
                            <td><button type="submit">Get Tax</button></td>
                            <td><button onClick={this.handleReset}>Reset</button></td>
                        </tr>
                    </table>
                </form>
            </div>
        );
    }
}
export default TaxCalculator