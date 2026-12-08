---
layout: note
title: Linear Regression
date: 2026-12-08
author: Roshan Iruku
read_time: 15 min
permalink: /books/introduction-to-statistical-learning/linear-regression/
toc: true
math: true
---

# Introduction

This chapter will be dedicated to implementing a linear regression function from scratch, grounded by the equations and principles found in the book. Having a good understanding of linear regression is very important to build on more complex prediction methods. 

## What is Linear Regression? 

Linear regression is predicting a quantitative predictor $Y$ on the basis on a single predictor $X$ for simple regression (cases that I have mostly seen). It assumes there is an approximate linear relationship between $X$ and $Y$. 

Using math, we can write a linear regression as:
$$ Y = \beta_1X_1 + \beta_0$$
which is read as we are regressing $Y$ onto $X$. The equation about resembles $Y = mx +b$. Here in practice our coefficients $\beta_i$ are not known. 

To estimate our coefficients lets say $n$ observations are denoted as $(x_1,y_1) \dots (x_2, y_2) \dots (x_n, y_n)$. 

To obtain the coefficients $\beta_1$ and $\beta_0$ and find the line created by our coefficients as close to prediction our observation we need to minimize the square distance between the observation and our line. 

Let $\hat{Y} = \hat{\beta_0} + \hat{\beta_1}x_i$ be the prediction based on an $i$th value. Our $i$th residual can be respresented as $e_i = y_i - \hat{y}_i$. 

$$RSS = e^2_1 e^2_2 \dots e^2_n$$
Here is the residual sum of squares (RSS). 
$$RSS = (y_1 - \hat{\beta_0} -   \hat{\beta_1}x_1)^2 \dots (y_n - \hat{\beta_0} -   \hat{\beta_1}x_n)^2  $$

Simplify that our $\beta_1$ slope and $\beta_0$  $$\hat{β_1} = \frac{\sum^n_{i=1}(x_i-\bar{x})(y_i-\bar{y})}{β_1 = \sum^n_{i=1}({x_i - \bar{x}})} $$
$$ \hat{\beta_0} = \bar{y} - \hat{\beta_1}\bar{x}$$
$\bar{y}$ and $\bar{x}$ are the sample means. 

## Assessing the Accuracy of the Coefficient Estimates 

We want to asses the accuracy of our coefficient estimates $\beta_1$ and $\beta_0$. We can start by assuming the true relationship between $X$ and $Y$. This takes the form of $Y = f(X) + \varepsilon$ where $f$ is an unknown function $f$ and it is supposed to be approximated by a linear function. 

$$Y = β_0 + β_1X + \varepsilon$$
Here $\beta_0$ is the intercept term and $\beta_1$ is the slope. The error term is a catch-all for what we miss with this simple model.

The true relationship is most likely not perfectly linear, and there may exist variables that create variation in $Y$

The model given by defines the population regression line, which population regression line is the best linear approximation to the true relationship between $X$ and $Y$.  

The true relationship is generally not known for real data, but the least squares line can always be computed using the coefficient estimates. 

The difference between the population regression line and the least squares line lies in the sample $\mu$ vs the true population mean $\bar{\mu}$   

How acaccurate is the estimation of the sample mean $\hat{\mu}$ compared to the actual population mean e $\mu$? It is established that the $\hat{\mu}$ averaged over many samples is close to the population mean $\mu$ however, a single estimate may substantially overestimate $\hat{\mu}$. 

We want to check how far $\hat{\mu}$ is away from $\mu$. 

$$ Var(\hat{\mu}) = SE(\hat{\mu}) = \frac{\sigma^2}{n} $$

$\sigma$ is the standard deviation of each $y_i$ of $Y$.  The more observations we have the smaller the standard error of $\hat{\mu}$ due to the inverse relationship. 

We can also compute the coefficients closeness to their true values $\beta_0$ and $\beta_1$. 

$$ SE(\hat{\beta}_0)^2 = Var(\varepsilon) [\frac{1}{n}+ \frac{\bar{x}}{\sum^n_{i=1}(x_i - \bar{x}^2) }] $$

$$ SE(\hat{\beta}_1)^2 = [\frac{1}{n}+ \frac{\sigma^2}{\sum^n_{i=1}(x_i - \bar{x}^2) }] $$

In general $\sigma^2$ is not known, but estimated by residual standard error.

$$RSE = \sqrt{RSS/(n-2)}$$ 
A 95% confidence interval is defined as a range of values where 95% probability that given range contains the true unknown value of the parameter we are trying to find out. 

For linear regression a 95% confidence interval for $\beta_1$ look like 

$$\hat{\beta_1} = \pm  2 \times SE(\hat{\beta_1}) $$

The range would me $$[\hat{\beta_1} - 2 \times SE(\hat{\beta_1}), \hat{\beta_1} + 2 \times SE(\hat{\beta_1})]  $$
We can use the t-statistic to determine how many estimated SE a sample estimate is from a given value.  

Innocent until proven guilty. Here we want to assume our predictor has zero effect on our response. If our $t$ statistic is close to 0 then we don't have strong evidence our predictor matters.

We want a high t statistic.

$$t = \frac{\hat{\beta_1} - 0}{SE(\hat{\beta_1})} $$
If there is no relationship between $X$ and $Y$ we will have a t-distribution with $n-2$ degrees of freedom.

If we see a small $p$-value we can reject the null hypothesis and $X$ has a relationship with $Y$ 

## Assessing the Accuracy of the Model

$RSE$ is considered a measure of lack of fit of the model to your observations. So essentially , a high $RSE$ means your model doesn't fir the data well. 

$R^2$ measures the of fit between a value of 0 and 1. 

$$R^2 = \frac {TSS-RSS}{TSS} = 1 - \frac{RSS}{TSS},  TSS = \sum(y_i - \bar{y}_i)^2$$
TSS measures the total variation in the observed outcome based on its mean, while RSS measures variation between observed value and the model. 

We use correlation to measure the linear strength of two variables
$$r = Cor(X,Y)$$ and $$ R^2 = r^2 $$ in a linear model

## Multiple Linear Regression

$$Y = \beta_0 + \beta_1X_1 \dots \beta_nX_n + \varepsilon $$

The questions we need to ask is exactly what predictors are useful in predicting the response, what response value should we actually predict, questions like that.

### One: Is There a Relationship Between the Response and Predictors?

Now instead of finding the t statistic, since we have multiple predictors we use an F statistic
$$ F = \frac{TSS - RSS/p}{RSS/(n-p-1)}$$
How large does $F$ statistic need to reject the $H_0$. It depends on the values of $n$ and $p$. When $n$ is large, an $F$-statistic that is just larger than 1 can provide evidence against $H_0$. F-statistic follows a F-distribution

Given these individual p-values for each variable, why do we need to look at the overall F-statistic? After all, it seems likely that if any one of the p-values for the individual variables is very small, then at least one of the predictors is related to the response. However, this logic is flawed, especially when the number of predictors p is large.

We can't use individual p-values and t-statistics to see associations between multiple predictors. 

### Two: Deciding on Important Variables

The task of determining which predictors are associated with the response, in order to fit a single model involving only those predictors, is referred to as variable selection.

Forward selection - begin with a null model that contains only an intercept. The fit $p$ simple linear regressions and add the null model to the variable with the lowest RSS. We then add to that model the variable that gives us the lowest RSS for the new two-variable model. 

Backward selection - We start with all variables in the model and remove variable with the largest p-value, This procedure is continued until a stopping rule is reached. 

Mixed selection - mix of both forward and backward

### Three: Model Fit

Two most common methods of measuring model fit are $R^2$ and RSE.

$$RSE = \sqrt{\frac{1}{n-p-1}RSS}$$ 
### Four: Predictions


In order to predict $Y$ on the basis for the predictors $X_1, X_, \dots X_p$ . 

The least square plane is $$\hat{Y} = \hat{\beta_0} + \hat{\beta_1}X_1 + \dots + \hat{\beta_p}X_p $$
Estimate for 

$$f(X) = \beta_0 + \beta_1X_1 + \dots + \beta_pX_p $$
Assuming $f(X)$ introduces irreducible error inducting model bias. 

### Qualitative Predictors 

We have only assumed our variables are quantitative but in practice sometimes our predictors can be qualitative.

Suppose we have a predictor $$ x_i = 1 || 0 $$
based on if the person owns a house or does not. If the person owns a house then

$$ y_i = \beta_0 + \beta_1+x_i + \varepsilon_i = \beta_0 + \beta_1 + \varepsilon_i$$

If the person does not own a house  $$ y_i = \beta_0 + \beta_1+x_i + \varepsilon_i = \beta_0 - \beta_1 + \varepsilon_i$$
$$ x_i = \begin{cases} 1 & \text{if } i\text{th person owns a house} \\ 0 & \text{if } i\text{th person does not own a house,} \end{cases} $$
### Outliers and High leverage points

Outliers can arise for a variety of reasons, such as incorrect recording of an observation during data collection. it leads to almost no change in the slope, and a miniscule reduction in the intercept. 

High leverage, in that the predictor value for this observation is large relative to the other observations but still fits within the slope.

### Collinearity

Collinearity refers to the situation in which two or more predictor variables collinearity are closely related to one another.

Since collinearity reduces the accuracy of the estimates of the regression coefficients, it causes the standard error for $\hat{\beta}_j$ to grow. 

Collinearity results in a decline in the t-statistic. This means we may fail to reject $H_0$. This means the power of the hypothesis is reduced by collinearity. 

A simple way to detect collinearity is to look at the correlation matrix of the predictors. it is possible for collinearity to exist between three or more variables. This is multicollinearity. We can compute the variance inflation factor (VIF).

The VIF is the ratio of the variance of $\hat{\beta_j}$ when fitting the full model divided by the variance of $\hat{\beta}_j$. The smallest possible value for VIF is 1. 

The VIF for each variable an be computed using the formula $$ VIF(\hat{\beta_j}) = \frac{1}{1 - R^2_{X_j|X-j}}$$ 
Here $R^2$ is the regression of $X_j$ onto all other possible predictors. If $R^2_{X_j | X_-j}$ is close to one then collinearity is present therefore VIF is going to be large.

### Comparison of Linear Regression with K-Nearest Neighbors

Linear regression is parametric approach because we assume the underlying function $f(X)$ is linear. Parametric methods are easier to fit and quite interpretable due to their fixed paramter size. In the case linear regression, the coefficients have simpple interpretations. 

However, parametric methods make strong assumptions of the form $f(X)$. If the specified functional form is far from the truth the model would perform poorly. 

In contrast, non-parametric methods do not explicitly assume a parametric form for f(X), and thereby provide an alternative and more flexible approach for performing regression.

The simplest non parametric methods K-nearest neighbours regression can do this. 

KNN regression first identifies the K training observations that are closest to $x_0$, represented by $N_0$. It then estimates $f(x_0)$ using the average of all the training responses. 

In general, the optimal value for K will depend on the bias-variance tradeoff.

to that of KNN for low values of K. However, for K ≥ 4, KNN outperforms linear regression. In higher dimensions, KNN often performs worse than linear regression.

As a general rule, parametric methods will tend to outperform non-parametric approaches when there is a small number of observations per predictor. 

### Implementation

The implementation of linear regression from scratch is in the provided GitHub.

[Back to chapter notes]({{ '/books/introduction-to-statistical-learning/' | relative_url }})
