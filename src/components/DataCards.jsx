import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const DataCards = ({ cards, className = "" }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 ${className}`}>
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <Card
            key={index}
            className="overflow-hidden hover:shadow-md transition-all duration-200 border-[#e5e7eb] border-2 shadow-md"
          >
            <CardContent className="space-y-1  px-5">
              <p className="text-base font-medium">
                {card.title}
              </p>

              <h2 className="text-[2rem] leading-none font-semibold tracking-tight">
                {card.value}
              </h2>

              <div className="flex items-center gap-2">
                <div className={`flex items-center gap-1 ${card.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                  {card.isPositive ? (
                    <ArrowUp className="h-4 w-4" />
                  ) : (
                    <ArrowDown className="h-4 w-4" />
                  )}
                  <span className="text-sm font-medium">{Math.abs(card.percentage)}%</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {card.subtitle}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default DataCards;