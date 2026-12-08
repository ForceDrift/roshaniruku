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
$$ Y = \beta_0 + \beta_1 X $$
which is read as "regressing $Y$ onto $X$." The equation resembles $Y = mx + b$. In practice our coefficients $\beta_0, \beta_1$ are unknown.

To estimate our coefficients, let $n$ observations be denoted as $(x_1,y_1), (x_2, y_2), \dots, (x_n, y_n)$.

To obtain $\hat{\beta}_0$ and $\hat{\beta}_1$ and find the line as close as possible to the observations, we minimize the squared distance between observations and our line.

Let $\hat{y}_i = \hat{\beta}_0 + \hat{\beta}_1 x_i$ be the prediction for the $i$th value. The $i$th residual is $e_i = y_i - \hat{y}_i$.

The residual sum of squares (RSS) is:
$$RSS = e_1^2 + e_2^2 + \dots + e_n^2$$
$$RSS = (y_1 - \hat{\beta}_0 - \hat{\beta}_1 x_1)^2 + \dots + (y_n - \hat{\beta}_0 - \hat{\beta}_1 x_n)^2$$

Minimizing RSS gives the least squares coefficient estimates:
$$\hat{\beta}_1 = \frac{\sum_{i=1}^{n}(x_i-\bar{x})(y_i-\bar{y})}{\sum_{i=1}^{n}(x_i - \bar{x})^2} $$
$$ \hat{\beta}_0 = \bar{y} - \hat{\beta}_1\bar{x}$$
where $\bar{y}$ and $\bar{x}$ are the sample means.


## Assessing the Accuracy of the Coefficient Estimates

We want to assess the accuracy of our coefficient estimates $\hat{\beta}_0$ and $\hat{\beta}_1$. We assume the true relationship between $X$ and $Y$ takes the form $Y = f(X) + \varepsilon$, where $f$ is unknown and approximated by a linear function:

$$Y = \beta_0 + \beta_1 X + \varepsilon$$

Here $\beta_0$ is the intercept, $\beta_1$ is the slope, and $\varepsilon$ is a catch-all error term for what this simple model misses.

The true relationship is usually not perfectly linear, and other variables may create variation in $Y$. This model defines the population regression line, the best linear approximation to the true relationship between $X$ and $Y$.

The true relationship is generally unknown for real data, but the least squares line can always be computed. The difference is analogous to the sample mean $\hat{\mu}$ versus the true population mean $\mu$: $\hat{\mu}$ averaged over many samples is close to $\mu$, but a single estimate may be off.

To quantify how far $\hat{\mu}$ is from $\mu$:
$$ Var(\hat{\mu}) = SE(\hat{\mu})^2 = \frac{\sigma^2}{n} $$
where $\sigma^2 = Var(\varepsilon)$. More observations mean smaller standard error.

For the coefficients:
$$ SE(\hat{\beta}_0)^2 = \sigma^2 \left[\frac{1}{n}+ \frac{\bar{x}^2}{\sum_{i=1}^{n}(x_i - \bar{x})^2} \right] $$
$$ SE(\hat{\beta}_1)^2 = \frac{\sigma^2}{\sum_{i=1}^{n}(x_i - \bar{x})^2 } $$

In general $\sigma^2$ is unknown, but can be estimated by the residual standard error:
$$RSE = \sqrt{RSS/(n-2)}$$

A 95% confidence interval is a range with 95% probability of containing the true parameter. For $\beta_1$:
$$\hat{\beta}_1 \pm 2 \cdot SE(\hat{\beta}_1) $$
That is,
$$[\hat{\beta}_1 - 2 \cdot SE(\hat{\beta}_1),\; \hat{\beta}_1 + 2 \cdot SE(\hat{\beta}_1)]$$

We use a t-statistic to measure how many standard errors $\hat{\beta}_1$ is from 0:
$$t = \frac{\hat{\beta}_1 - 0}{SE(\hat{\beta}_1)} $$
If there is no relationship between $X$ and $Y$, this follows a $t$-distribution with $n-2$ degrees of freedom. A small $p$-value lets us reject the null hypothesis $H_0: \beta_1 = 0$ and conclude there is a relationship.


## Assessing the Accuracy of the Model

$RSE$ is considered a measure of lack of fit of the model to the data. A high $RSE$ means the model does not fit well.

$R^2$ measures goodness of fit on a scale from 0 to 1:
$$R^2 = \frac{TSS-RSS}{TSS} = 1 - \frac{RSS}{TSS}, \qquad TSS = \sum_{i=1}^{n}(y_i - \bar{y})^2$$
TSS measures total variation in the response around its mean, while RSS measures variation left unexplained by the model.

For simple linear regression, $R^2 = r^2$ where $r = Cor(X,Y)$.

## Multiple Linear Regression

$$Y = \beta_0 + \beta_1 X_1 + \dots + \beta_p X_p + \varepsilon $$

The questions we need to ask is exactly what predictors are useful in predicting the response, what response value should we actually predict, questions like that.

### One: Is There a Relationship Between the Response and Predictors?

With multiple predictors we use an F-statistic instead of individual t-statistics:
$$ F = \frac{(TSS - RSS)/p}{RSS/(n-p-1)}$$
How large $F$ must be to reject $H_0$ depends on $n$ and $p$. When $n$ is large, an $F$-statistic just above 1 can provide evidence against $H_0$. The $F$-statistic follows an $F$-distribution.

Given these individual p-values for each variable, why do we need to look at the overall F-statistic? After all, it seems likely that if any one of the p-values for the individual variables is very small, then at least one of the predictors is related to the response. However, this logic is flawed, especially when the number of predictors p is large.

We can't use individual p-values and t-statistics to see associations between multiple predictors. 

### Two: Deciding on Important Variables

The task of determining which predictors are associated with the response, in order to fit a single model involving only those predictors, is referred to as variable selection.

Forward selection - begin with a null model (intercept only), fit $p$ simple linear regressions, and add the variable with the lowest RSS. Then add the variable that gives the lowest RSS for the new two-variable model, and so on.

Backward selection - start with all variables and remove the variable with the largest p-value, repeating until a stopping rule is reached.

Mixed selection - a combination of forward and backward selection.

### Three: Model Fit

Two most common methods of measuring model fit are $R^2$ and RSE.

$$RSE = \sqrt{\frac{1}{n-p-1}RSS}$$ 
### Four: Predictions


To predict $Y$ from predictors $X_1, X_2, \dots, X_p$, the least squares plane is
$$\hat{Y} = \hat{\beta}_0 + \hat{\beta}_1 X_1 + \dots + \hat{\beta}_p X_p $$
which estimates
$$f(X) = \beta_0 + \beta_1 X_1 + \dots + \beta_p X_p.$$
Even with a good estimate, irreducible error and potential model bias remain.


### Qualitative Predictors 

We have only assumed our variables are quantitative but in practice sometimes our predictors can be qualitative.

Suppose we encode a predictor as
$$ x_i = \begin{cases} 1 & \text{if the } i\text{th person owns a house} \\ 0 & \text{if the } i\text{th person does not own a house.} \end{cases} $$

Then the model becomes $y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$. If the person owns a house ($x_i=1$):
$$ y_i = \beta_0 + \beta_1 + \varepsilon_i$$
If the person does not own a house ($x_i=0$):
$$ y_i = \beta_0 + \varepsilon_i$$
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

Linear regression is a parametric approach because we assume $f(X)$ is linear. Parametric methods are easier to fit and interpretable due to their fixed parameter size; in linear regression, coefficients have simple interpretations.

However, parametric methods make strong assumptions about the form of $f(X)$. If the assumed form is far from the truth, the model performs poorly.

Non-parametric methods do not assume a parametric form for $f(X)$, providing a more flexible alternative. K-nearest neighbors (KNN) regression is a simple example.


KNN regression identifies the $K$ training observations closest to $x_0$ (the neighborhood $N_0$) and estimates $f(x_0)$ as the average of their responses. The optimal $K$ depends on the bias-variance tradeoff.

As a rule, parametric methods tend to outperform non-parametric approaches when there are few observations per predictor, or when the true relationship is close to linear.


### Implementation

The implementation of linear regression from scratch is in the [Exercise code](https://github.com/ForceDrift/islr-notes) repository.

[Back to chapter notes]({{ '/books/introduction-to-statistical-learning/' | relative_url }})
