import moment from "moment";
import ChartDounut from "../../models/Helper/ChartDounut";
import { ColorsPalet,  ServiceStatus } from "../../models/Helper/ConfigConstants";
import { index } from "d3";
import 'moment-timezone';


interface DateInfo {
    date: string;
    weekOfMonth: number;
    dayId: number;
    year: number;
    quarter: number;
}


class ClientSideHelper {

    getColors = (length:any) => {
        let colors: string[] = [];
        for (let index = 0; index < length; index++) {
            colors.push(ColorsPalet[index]);
        }
        return colors;
    }

 getStatusColor = (status: ServiceStatus): string => {
    switch (status) {
      case 'Submitted':
        return '#585177ff'; // Green
      case 'Completed':
        return '#5d8b54ff'; // Blue
      case 'Cancelled':
        return '#af4e4eff'; // Gray
      case 'Assigned':
        return '#bba256ff'; // Amber
      case 'Rescheduled':
        return '#65bdb1ff'; // Amber
       case 'Noted':
        return '#65bdb1ff'; // Amber
      default:
        return '#607D8B';
    }
  };

    generateRandomPassword = () => {
        const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
        const uppercaseLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = '0123456789';
        const specialCharacters = '!@#$%^&*()-_=+';

        const allCharacters = lowercaseLetters + uppercaseLetters + numbers + specialCharacters;

        let password = '';

        // Ensure at least one lowercase letter
        password += lowercaseLetters[Math.floor(Math.random() * lowercaseLetters.length)];

        // Ensure at least one capital letter
        password += uppercaseLetters[Math.floor(Math.random() * uppercaseLetters.length)];

        // Ensure at least one digit
        password += numbers[Math.floor(Math.random() * numbers.length)];

        // Ensure at least one special character
        password += specialCharacters[Math.floor(Math.random() * specialCharacters.length)];

        // Generate remaining characters
        for (let i = 4; i < 8; i++) {
            const randomIndex = Math.floor(Math.random() * allCharacters.length);
            password += allCharacters[randomIndex];
        }

        // Shuffle the characters to make the password more random
        password = password.split('').sort(() => Math.random() - 0.5).join('');

        return password;
    };


     formatDate = (date: Date | string | null | undefined): string => {
            if (!date) return '';
            
            // Convert string to Date if needed
            const dateObj = typeof date === 'string' ? new Date(date) : date;
            
            if (isNaN(dateObj.getTime())) return 'Invalid Date';
            
            return dateObj.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
    };
    


    getSunBurstChartData(data: any, name: string) {

        const multiplier: number = 1000;
        let nd: number = 0,
            d: number = 0,
            naprov: number = 0,
            aprov: number = 0,
            na: number = 0,
            aw: number = 0,
            pa: number = 0,
            co: number = 0,
            pr: number = 0,
            ex: number = 0;


        data.forEach((element: any) => {

            if ((element["employeeStatus"]) == "Completed") {
                d += 1;
                if ((element["managerStatus"]) == "Not Approved") {
                    naprov += 1
                }
                else {
                    aprov += 1

                    switch (element["levelInfo"]) {
                        case "Aware":
                            aw += 1
                            break;
                        case "N/A":
                            na += 1
                            break;
                        case "Practiced":
                            pa += 1
                            break;
                        case "Competent":
                            co += 1
                            break;
                        case "Proficient":
                            pr += 1
                            break;
                        case "Expert":
                            ex += 1
                            break;
                    }
                }
            }
            else {
                nd += 1;
            }
        });


        let response: any = {}
        // if (d == 0 && nd == 0) {
        //     response = null;
        // }
        // else {


            response = {
                "name": name,
                children: [
                    {
                        "name": "Not Done",
                        "value": nd * multiplier
                    },
                    {
                        "name": "Done",
                        children: [
                            {
                                "name": "Approved", children: [
                                    { "name": "NA", "value": na * multiplier },
                                    { "name": "Aware", "value": aw * multiplier },
                                    { "name": "Practiced", "value": pa * multiplier },
                                    { "name": "Competent", "value": co * multiplier },
                                    { "name": "Proficient", "value": pr * multiplier },
                                    { "name": "Expert", "value": ex * multiplier },
                                ],
                            },
                            { "name": "Not Approved", "value": naprov * multiplier }

                        ],
                    }
                ],
            };
        // }
        return response;

    }

    //Generating count of Data based on Field
    getCountByColumn(data: any, fieldName: string, noName?: string, conditionvariable?: string, conditionvalue?:any) {
        let response: ChartDounut = {
            data: [],
            labels: [],
            backColor: [],
        };

        data.map((element: any) => {
            
            let valInfo: string = (element[fieldName as keyof typeof element] == null) ? noName : element[fieldName];
            if (response.labels.indexOf(valInfo) < 0) {
                response.labels.push(valInfo);
                response.data.push(0);
            }
            else{

                if (conditionvalue){
                    if (element[conditionvariable as keyof typeof element].indexOf(conditionvalue)>-1){
                        let i: number = response.labels.indexOf(valInfo);
                        response.data[i] = response.data[i] + 1
                    }
                }
                else{
                    let i: number = response.labels.indexOf(valInfo);
                    response.data[i] = response.data[i] + 1
                }

               
            }

        });
        response.backColor = this.getColors(response.data.length)
        return response;
    }


    getWeekNumberOfYear = (date: string): number => {
        const m = moment(date, 'YYYY-MM-DD');
        return m.isoWeek();
    }



    getWeekFromDate = (date: string): string =>{
        // Parse the date and ensure it is valid
        const momentDate = moment(date);
        if (!momentDate.isValid()) {
            throw new Error("Invalid date format. Expected format: 'YYYY-MM-DD'.");
        }
    
        // Generate the week info in the 'YYYY-WWW' format
        const year = momentDate.isoWeekYear(); // ISO week year
        const week = momentDate.isoWeek();    // ISO week number
        const formattedWeek = `${year}-W${week.toString().padStart(2, "0")}`;
    
        return formattedWeek;
    }

    getMonthsInQuarter = (quarter: number): number[] => {
        if (quarter < 1 || quarter > 4) {
            throw new Error('Quarter must be between 1 and 4');
        }
        const monthsPerQuarter: number[][] = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [9, 10, 11]
        ];
        return monthsPerQuarter[quarter - 1];
    }

    getWeeksInQaurter = (year: number, quarter: number) => {
        const month: number[] = this.getMonthsInQuarter(quarter);
        let listmonthInfo: any[] = [];
        let counter: number = 0;
        month.forEach((element: number) => {

            const m = moment().month(element).startOf('month').format('MMMM');
            let w = this.getWeeksInMonth(year, element);
            counter = counter + w.length;
            let obj: any = {
                name: m,
                weeks: w,
                weekColSpan: w.length
            }
            listmonthInfo.push(obj);
        });

        let results: any = {
            year: year,
            quarter: quarter,
            quarterColSpan: counter,
            month_Weeks: listmonthInfo
        };

        return results;

    }

    formatStringWithInteger(str: string, num: number): string {
        const formattedNum = num < 10 ? `0${num}` : num.toString();
        return `${str}${formattedNum}`;
    }

    getWeeksInMonth = (year: number, month: number): any[] => {
        const weeks: any[] = [];
        const firstDayOfMonth = moment().year(year).month(month).startOf('month');
        const numDaysInMonth = firstDayOfMonth.daysInMonth();
        const numWeeksInMonth = Math.ceil((numDaysInMonth + firstDayOfMonth.day()) / 7);
        for (let week = 0; week < numWeeksInMonth; week++) {
            const startDate = moment(firstDayOfMonth).add(week, 'weeks').startOf('week').format('YYYY-MM-DD');
            const endDate = moment(startDate).endOf('week');
            if (endDate.month() == month) {
                let weeksInfo: any = this.getWeekNumberOfYear(moment(startDate).endOf('week').format('YYYY-MM-DD'));
                let obj: any = {
                    startDate: startDate,
                    endDate: moment(startDate).endOf('week').format('YYYY-MM-DD'),
                    WeekIndex: this.formatStringWithInteger("W", weeksInfo)
                };
                weeks.push(obj);
            }
        }
        return weeks;
    }


    getQuater_Year = (quarterInfo: string) => {
        const quarterStr: string = quarterInfo.split(" ")[1].split("-")[0];
        const yearStr: string = quarterInfo.split(" ")[1].split("-")[1];
        let obj: any = {
            year: parseInt(yearStr, 10),
            quarter: parseInt(quarterStr, 10)
        }
        return obj
    }

    getCurrentDateYearlyWeekIndex = (): string => {
        const currentDate = moment();
        const yearlyWeekIndex = currentDate.week();
        const weekFormate: string = this.formatStringWithInteger("W", yearlyWeekIndex);
        return weekFormate;
    }

    initCap = (str: string): string => {
        return str.toLowerCase().replace(/(?:^|\s)\w/g, (match) => {
            return match.toUpperCase();
        });
    }

    getQuarterWeeks(year: number, quarter: number): any {
        // Calculate the start and end dates of the quarter
        const startDate = moment(`${year}-01-01`).quarter(quarter);
        const endDate = moment(startDate).endOf('quarter');

        // Get the week numbers for the start and end dates
        const startWeek = year + "-" + this.formatStringWithInteger("W", startDate.isoWeek());
        const endWeek = year + "-" + this.formatStringWithInteger("W", endDate.isoWeek());

        return { startWeek, endWeek };
    }

    getISOWeekString = (date:any) => {
        const year = date.getFullYear();
        const week = date.toLocaleDateString(undefined, { week: 'numeric' });
        return `${year}-W${week}`;
    };

    getCurrentQurter():any{
        const currentDate = moment();
        let q = currentDate.quarter();
        let y = currentDate.year();
        return (q>9)?"Quarter "+q+"-"+y:"Quarter 0"+q+"-"+y


    }

    //takes of formate Quarter 03-2024
    getQuarterStartAndEnd(quarterString: string): { startDate: string; endDate: string } | null {
        const match = quarterString.match(/Quarter (\d+)-(\d{4})/);
    
        if (!match) {
            console.error("Invalid quarter format. Expected format: 'Quarter X-YYYY'.");
            return null;
        }
    
        const quarter = parseInt(match[1], 10); // Extract the quarter (1-4)
        const year = parseInt(match[2], 10);   // Extract the year
    
        if (quarter < 1 || quarter > 4) {
            console.error("Quarter must be between 1 and 4.");
            return null;
        }
    
        // Calculate the start and end dates for the given quarter
        const startDate = moment({ year }).quarter(quarter).startOf('quarter').format("YYYY-MM-DD");
        const endDate = moment({ year }).quarter(quarter).endOf('quarter').format("YYYY-MM-DD");
    
        return { startDate, endDate };
    }

    generateMeetingDates(startDate: string, endDate: string, frequency:string): string[] {
        let start = moment(startDate);
        start = start.add(3, 'hours');

        let  end = moment(endDate);
        end = end.add(3, 'hours');
        let current = start.clone();  // Clone to avoid mutating original
        const meetingDates: string[] = [];
    
        while (current.isBefore(end) || current.isSame(end)) {
            meetingDates.push(current.toISOString());
    
            switch (frequency) {
                case 'daily':
                    current = current.add(1, 'day');
                    break;
                case 'weekly':
                    current = current.add(1, 'week');
                    break;
                case 'bi-weekly':
                    current = current.add(2, 'week');
                    break;
                case 'monthly':
                    current = current.add(1, 'month');
                    break;
                case 'quarterly':
                    current = current.add(3, 'month');
                    break;
                case 'yearly':
                    current = current.add(1, 'year');
                    break;
                default:
                    throw new Error(`Unsupported frequency: ${frequency}`);
            }
        }
    
        return meetingDates;
    };

    getWorkingDaysInMonth = (startDate: string, endDate: string): DateInfo[] => {
        const start = moment(startDate);
        const end = moment(endDate);
        const workingDays: DateInfo[] = [];
    
        const getWeekOfMonth = (date: moment.Moment): number => {
            const firstDayOfMonth = date.clone().startOf('month');
            const dayOfWeek = firstDayOfMonth.day(); // Get the day of the week of the first day
            const adjustedDate = date.date() + dayOfWeek; // Adjust for week start
            const weekNumber = Math.ceil(adjustedDate / 7); // Calculate the week number
            return weekNumber;
        };
    
        // Loop through each day between startDate and endDate
        while (start.isSameOrBefore(end)) {
            const dayOfWeek = start.day(); // Get the day of the week (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    
            // Add Sunday to Friday (0 to 5), excluding Saturday (6)
            if (dayOfWeek >= 0 && dayOfWeek <= 4) {
                workingDays.push({
                    date: start.format('YYYY-MM-DD'),
                    weekOfMonth: getWeekOfMonth(start), // Numeric week number
                    dayId: dayOfWeek, // ID for the day of the week (0 = Sunday, ..., 5 = Friday)
                    year: start.year(), // Year of the current date
                    quarter: start.quarter() // Quarter of the year (1 to 4)
                });
            }
    
            // Move to the next day
            start.add(1, 'day');
        }
    
        return workingDays;
    };

    filterWorkingDaysMonthly = (startDate: string, endDate: string, dayId: number, weekOfMonth: number): any => {
        let workingDays: DateInfo[] = this.getWorkingDaysInMonth(startDate, endDate)
        if (weekOfMonth  != undefined && dayId != undefined) 
        return workingDays.filter(day => day.dayId === dayId && day.weekOfMonth === weekOfMonth);
    };

    filterWorkingDaysWeekly = (startDate: string, endDate: string, dayId: number): any => {
        let workingDays: DateInfo[] = this.getWorkingDaysInMonth(startDate, endDate)
        if (dayId != undefined) 
        return workingDays.filter(day => day.dayId === dayId);
    };

    filterWorkingDaysDaily = (startDate: string, endDate: string): DateInfo[] => {
        let workingDays: DateInfo[] = this.getWorkingDaysInMonth(startDate, endDate)
        return workingDays;
    };

    getDurationInMinutes = (start: any, end: any): number => {
        // Parse the input strings into moment objects
        const startTime = moment(start);
        const endTime = moment(end);
        // Calculate the duration in minutes
        const durationInMinutes = moment.duration(endTime.diff(startTime)).asMinutes();
        return durationInMinutes;
    };

    updateDateTime = (dateText: string, timeInfo: Date): string => {
        // Parse dateText and convert to 'Asia/Riyadh' timezone
        let finalDate = moment(dateText);
    
        // Extract time components from the timeInfo Date object
        const hours = timeInfo.getHours();
        const minutes = timeInfo.getMinutes();
        const seconds = timeInfo.getSeconds();
    
        // Set the extracted time on the finalDate object
        finalDate = finalDate.hour(hours).minute(minutes).second(seconds);
    
        // Add 3 hours to the final time
        finalDate = finalDate.add(3, 'hours');
    
        // Return the ISO string with the applied time and timezone
        return finalDate.format('YYYY-MM-DDTHH:mm:ssZ');
    };
}

export default new ClientSideHelper();