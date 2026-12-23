
import { useEffect, useState } from 'react'

import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { notifyTransaction } from '@/utils/notify'

import type { Employee, EmployeeFormValues } from '@/types/employee'

interface EmployeeFunctionResponse {
    employees?: Employee[]
    employee?: Employee
    error?: string
}

async function callEmployeeFunction(
    body: Record<string, unknown>
): Promise<EmployeeFunctionResponse> {
    const { data, error } = await supabase.functions.invoke(
        'employee-management',
        { body }
    )

    if (error) {
        if (error.context instanceof Response) {
            try {
                const response = await error.context.json()
                throw new Error(response.error || error.message)
            } catch (responseError) {
                if (responseError instanceof Error) {
                    throw responseError
                }
            }
        }

        throw new Error(error.message)
    }

    if (data?.error) {
        throw new Error(data.error)
    }

    return data as EmployeeFunctionResponse
}

const sortByFirstName = (list: Employee[]) =>
    [...list].sort((a, b) => a.f_name.localeCompare(b.f_name))

export function useEmployees() {
    const {
        user,
        profile,
        loading: authLoading,
        profileLoading,
    } = useAuth()

    const isAdmin = profile?.is_admin === true

    const [employees, setEmployees] = useState<Employee[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let active = true

        const loadEmployees = async () => {
            if (authLoading || profileLoading) return

            if (!user) {
                setEmployees([])
                setLoading(false)
                return
            }

            setLoading(true)

            try {
                const result = await callEmployeeFunction({
                    action: 'list',
                })

                if (active) {
                    setEmployees(sortByFirstName(result.employees ?? []))
                }
            } catch (error) {
                if (active) {
                    setEmployees([])

                    notifyTransaction(
                        false,
                        'Employees loaded',
                        error instanceof Error
                            ? error.message
                            : 'Failed to load employees'
                    )
                }
            } finally {
                if (active) setLoading(false)
            }
        }

        loadEmployees()

        return () => {
            active = false
        }
    }, [user?.id, authLoading, profileLoading])

    const addEmployee = async (values: EmployeeFormValues) => {
        try {
            const result = await callEmployeeFunction({
                action: 'create',
                values,
            })

            if (!result.employee) {
                throw new Error('Employee was not returned by the server.')
            }

            setEmployees((prev) =>
                sortByFirstName([...prev, result.employee!])
            )

            notifyTransaction(
                true,
                'Employee added',
                'Failed to add employee'
            )
        } catch (error) {
            notifyTransaction(
                false,
                'Employee added',
                error instanceof Error
                    ? error.message
                    : 'Failed to add employee'
            )

            throw error
        }
    }

    const updateEmployee = async (
        id: string,
        values: EmployeeFormValues
    ) => {
        try {
            const result = await callEmployeeFunction({
                action: 'update',
                id,
                values,
            })

            if (!result.employee) {
                throw new Error(
                    'Updated employee was not returned by the server.'
                )
            }

            setEmployees((prev) =>
                sortByFirstName(
                    prev.map((employee) =>
                        employee.id === id ? result.employee! : employee
                    )
                )
            )

            notifyTransaction(
                true,
                'Employee updated',
                'Failed to update employee'
            )
        } catch (error) {
            notifyTransaction(
                false,
                'Employee updated',
                error instanceof Error
                    ? error.message
                    : 'Failed to update employee'
            )

            throw error
        }
    }

    const deleteEmployee = async (id: string) => {
        if (!isAdmin) {
            const error = new Error(
                'You do not have permission to delete employees.'
            )

            notifyTransaction(
                false,
                'Employee deleted',
                error.message
            )

            throw error
        }

        try {
            await callEmployeeFunction({
                action: 'delete',
                id,
            })

            setEmployees((prev) =>
                prev.filter((employee) => employee.id !== id)
            )

            notifyTransaction(
                true,
                'Employee deleted',
                'Failed to delete employee'
            )
        } catch (error) {
            notifyTransaction(
                false,
                'Employee deleted',
                error instanceof Error
                    ? error.message
                    : 'Failed to delete employee'
            )

            throw error
        }
    }

    return {
        employees,
        loading,
        isAdmin,
        addEmployee,
        updateEmployee,
        deleteEmployee,
    }
}
