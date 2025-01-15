Imports System.Security.Cryptography
Imports System.Text.Encoding

Public Class Security

    Public Shared Function SHA_Hash(ByVal arg As String) As String
        Dim sha As New SHA1CryptoServiceProvider
        Dim hash As Byte() = sha.ComputeHash(UTF8.GetBytes(arg.Trim()))
        Return BitConverter.ToString(hash).Replace("-", "")
    End Function

    Public Shared Function MD5_Hash(ByVal arg As String) As String
        Dim md5 As New MD5CryptoServiceProvider
        Dim hash As Byte() = md5.ComputeHash(UTF8.GetBytes(arg.Trim()))
        Return BitConverter.ToString(hash).Replace("-", "")
    End Function

    Public Shared Function MD5_HashDecryptor(ByVal arg As String) As String
        Dim md5 As New MD5CryptoServiceProvider
        Dim hash As Byte() = md5.ComputeHash(UTF8.GetBytes(arg.Trim()))
        Return BitConverter.ToString(hash).Replace("-", "")
    End Function

    Public Shared Function RandomNums() As String
        Dim b(9) As Byte

        System.Security.Cryptography.RandomNumberGenerator.Create.GetNonZeroBytes(b)
        Dim nums = From r In b
                   Let n = CType(r, Integer).ToString()
                   Select n

        Return String.Join("", nums.ToArray())
    End Function

End Class

Public Class Crypto

    Public Shared Function Base64Encode(ByVal plainText) As String
        Dim plainTextBytes = System.Text.Encoding.UTF8.GetBytes(plainText)
        Return System.Convert.ToBase64String(plainTextBytes)
    End Function

    Public Shared Function Base64Decode(ByVal base64EncodedData) As String
        Dim base64EncodedBytes = System.Convert.FromBase64String(base64EncodedData)
        Return System.Text.Encoding.UTF8.GetString(base64EncodedBytes)
    End Function

End Class