"use client"
import { useState } from "react"
import { Card } from "./ui/card"
import { Checkbox } from "./ui/checkbox"
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover"
import { ScrollArea } from "./ui/scroll-area"
import { CalendarIcon } from "lucide-react"
import { Button } from "./ui/button"

import { format } from "date-fns"
import { Calendar } from "./ui/calendar"


const TodoList = () => {
    const[date,setDate]=useState<Date | undefined>(new Date());  
    const[open,setOpen]=useState(false);

    return (
        <div>
            <h1 className="text-lg font-medium mb-6">Todo List</h1>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button className="w-full">
                   <CalendarIcon/>
                    {date?format(date,"PPP"):<span>Pick a date</span>}
                </Button>
                  
              
            </PopoverTrigger>
            <PopoverContent> 
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(date)=>{
                    setDate(date);
                    setOpen(false);
                  }}
                  className="rounded-lg border"/>
            </PopoverContent>
          </Popover>
            {/* List */}
            <ScrollArea className="max-h-[480px] mt-4 overflow-y-auto">
                <div className="fle flex-col gap-4">
               {/* List Item */}
               <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" />
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" />
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" />
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" />
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
                <Card className="p-4">
                <div className="flex items-center gap-4">
                    <Checkbox id="item1" checked/>
                      <label htmlFor="item1" className="text-sm text-mute-foreground">
                        Finish the report for the quarterly meeting. This is the main Point.
                      </label>
                    
                </div>
               </Card>
               </div>
            </ScrollArea>
        </div>
    )
}

export default TodoList