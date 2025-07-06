import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = "" }) => {
  const baseClasses =
    "rounded-lg border bg-card text-card-foreground shadow-sm";

  return <div className={`${baseClasses} ${className}`}>{children}</div>;
};

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent: React.FC<CardContentProps> = ({
  children,
  className = "",
}) => {
  const baseClasses = "p-6 pt-0";

  return <div className={`${baseClasses} ${className}`}>{children}</div>;
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  children,
  className = "",
}) => {
  const baseClasses = "flex flex-col space-y-1.5 p-6";

  return <div className={`${baseClasses} ${className}`}>{children}</div>;
};

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle: React.FC<CardTitleProps> = ({
  children,
  className = "",
}) => {
  const baseClasses = "text-2xl font-semibold leading-none tracking-tight";

  return <h3 className={`${baseClasses} ${className}`}>{children}</h3>;
};
